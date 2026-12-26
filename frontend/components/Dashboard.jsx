"use client";

import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { dashboardStyles } from '@/assets/dummyStyles';
import { useAuth } from "@/context/AuthContext";
import KpiCard from '@/components/KpiCard';
import { EyeIcon, FileTextIcon, Trash2 } from "lucide-react";
import StatusBadge from '@/components/StatusBadge';
import { LoadingSpinner } from '@/components/LoadingIndicator';
import { useToast } from '@/components/ToastProvider';
import { API_BASE_URL } from '@/lib/config';
import ConfirmDialog from '@/components/ConfirmDialog';

/* normalize client object */
function normalizeClient(raw) {
  if (!raw) return { name: "", email: "", address: "", phone: "" };
  if (typeof raw === "string")
    return { name: raw, email: "", address: "", phone: "" };
  if (typeof raw === "object") {
    return {
      name: raw.name ?? raw.company ?? raw.client ?? "",
      email: raw.email ?? raw.emailAddress ?? "",
      address: raw.address ?? "",
      phone: raw.phone ?? raw.contact ?? "",
    };
  }
  return { name: "", email: "", address: "", phone: "" };
}

function currencyFmt(amount = 0, currency = "USD") {
  try {
    const n = Number(amount || 0);
    return new Intl.NumberFormat(
      "en-US",
      { style: "currency", currency }
    ).format(n);
  } catch {
    return `${currency} ${amount}`;
  }
}

function capitalize(s) {
  if (!s) return s;
  return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}

function formatDate(dateInput) {
  if (!dateInput) return "—";
  const d = dateInput instanceof Date ? dateInput : new Date(String(dateInput));
  if (Number.isNaN(d.getTime())) return "—";
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

const Dashboard = () => {
  const router = useRouter();
  const { getToken, isSignedIn } = useAuth();
  const showToast = useToast();

  const obtainToken = useCallback(async () => {
    if (typeof getToken !== "function") return null;
    try {
      let token = await getToken({ template: "default" }).catch(() => null);
      if (!token) {
        token = await getToken({ forceRefresh: true }).catch(() => null);
      }
      return token;
    } catch {
      return null;
    }
  }, [getToken]);

  const [storedInvoices, setStoredInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [businessProfile, setBusinessProfile] = useState(null);
  const [deletingInvoiceId, setDeletingInvoiceId] = useState("");
  const [invoiceToDelete, setInvoiceToDelete] = useState(null);

  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const token = await obtainToken();
      const headers = { Accept: "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`${API_BASE_URL}/api/invoices`, { method: "GET", headers });

      const json = await res.json().catch(() => null);

      if (res.status === 401) {
        setError("Unauthorized. Please sign in.");
        setStoredInvoices([]);
        return;
      }

      if (!res.ok) {
        throw new Error(json?.message || `Failed (${res.status})`);
      }

      const raw = json?.data || [];

      const mapped = (Array.isArray(raw) ? raw : []).map((inv) => {
        const amountVal = Number(inv?.total ?? inv?.amount ?? 0);
        const currency = (inv?.currency || "USD").toUpperCase();

        return {
          ...inv,
          id: inv?.invoiceNumber || inv?._id || String(inv?._id || ""),
          client: normalizeClient(inv?.client),
          amount: amountVal,
          currency,
          status:
            typeof inv?.status === "string"
              ? capitalize(inv.status)
              : inv?.status || "Draft",
        };
      });

      setStoredInvoices(mapped);
    } catch (err) {
      console.error("Failed to fetch invoices:", err);
      setError(err?.message || "Failed to load invoices");
      setStoredInvoices([]);
    } finally {
      setLoading(false);
    }
  }, [obtainToken]);

  const fetchBusinessProfile = useCallback(async () => {
    try {
      const token = await obtainToken();
      if (!token) return;

      const res = await fetch(`${API_BASE_URL}/api/businessProfile/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!res.ok) return;

      const json = await res.json().catch(() => null);
      if (json?.data) setBusinessProfile(json.data);
    } catch (err) {
      console.warn("Failed to fetch business profile:", err);
    }
  }, [obtainToken]);

  useEffect(() => {
    fetchInvoices();
    fetchBusinessProfile();

    function onStorage(e) {
      if (e.key === "invoices_v1") fetchInvoices();
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [fetchInvoices, fetchBusinessProfile, isSignedIn]);

  const kpis = useMemo(() => {
    const totalInvoices = storedInvoices.length;
    const paidInvoices = storedInvoices.filter(inv => inv.status === "Paid");
    const totalPaid = paidInvoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
    const totalUnpaid = storedInvoices
      .filter(inv => inv.status !== "Paid")
      .reduce((sum, inv) => sum + (inv.amount || 0), 0);
    const paidCount = paidInvoices.length;
    return { totalInvoices, totalPaid, totalUnpaid, paidCount };
  }, [storedInvoices]);

  const recent = useMemo(() => [...storedInvoices].slice(0, 5), [storedInvoices]);

  function getClientName(inv) {
    return inv?.client?.name || "Unknown";
  }

  function getClientInitial(inv) {
    const name = getClientName(inv);
    return name ? name.charAt(0).toUpperCase() : "?";
  }

  function openInvoice(inv) {
    if (!inv?.id) return;
    router.push(`/app/invoices/${inv.id}`);
  }

  async function deleteInvoice(inv) {
    if (!inv?.id || deletingInvoiceId) return;

    setDeletingInvoiceId(inv.id);
    try {
      const token = await obtainToken();
      if (!token) {
        showToast("Sign in to delete this invoice.", "error");
        router.push(`/login?from=${encodeURIComponent("/app/dashboard")}`);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/api/invoices/${encodeURIComponent(inv.id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      const result = await response.json().catch(() => null);

      if (response.status === 401) {
        showToast("Your session has expired. Please sign in again.", "error");
        router.push(`/login?from=${encodeURIComponent("/app/dashboard")}`);
        return;
      }
      if (!response.ok) {
        throw new Error(result?.message || `Could not delete invoice (${response.status}).`);
      }

      setStoredInvoices((current) => current.filter((invoice) => invoice.id !== inv.id));
      showToast("Invoice deleted.");
    } catch (deleteError) {
      console.error("Failed to delete invoice:", deleteError);
      showToast(deleteError?.message || "Could not delete invoice. Please try again.", "error");
    } finally {
      setDeletingInvoiceId("");
    }
  }

  async function confirmDeleteInvoice() {
    if (!invoiceToDelete) return;
    await deleteInvoice(invoiceToDelete);
    setInvoiceToDelete(null);
  }

  return (
    <div className={dashboardStyles.pageContainer}>
      <div className={dashboardStyles.headerContainer}>
        <div className="mb-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-800">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Workspace overview
        </div>
        <h1 className={dashboardStyles.headerTitle}>Dashboard</h1>
        <p className={dashboardStyles.headerSubtitle}>
          Keep an eye on your invoices, payments, and outstanding balances.
        </p>
      </div>

      {loading ? (
        <div role="status" aria-live="polite" className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs font-medium text-blue-800"><LoadingSpinner /> Loading your latest invoice data</div>
      ) : error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <div className="mb-3 text-sm font-medium text-rose-800">We couldn’t load your invoices. {error}</div>
          <div className="flex gap-2">
            <button onClick={fetchInvoices} className="rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-800">Try again</button>
            {String(error).toLowerCase().includes("unauthorized") && (
              <button onClick={() => router.push("/login")} className="rounded-lg border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-800">Sign in</button>
            )}
          </div>
        </div>
      ) : null}

      <div className={dashboardStyles.kpiGrid}>
        <KpiCard title="Total invoices" value={error ? "—" : kpis.totalInvoices} loading={loading} hint="Invoices in your workspace" iconType="document" />
        <KpiCard title="Paid amount" value={error ? "—" : currencyFmt(kpis.totalPaid, "USD")} loading={loading} hint="Total marked as paid" iconType="revenue" />
        <KpiCard title="Outstanding" value={error ? "—" : currencyFmt(kpis.totalUnpaid, "USD")} loading={loading} hint="Amount not yet marked paid" iconType="clock" />
      </div>

      <div className={dashboardStyles.mainGrid}>
        <div className={dashboardStyles.sidebarColumn}>
          <div className={dashboardStyles.quickStatsCard}>
            <h3 className={dashboardStyles.quickStatsTitle}>Quick Stats</h3>
            <div className='space-y-3'>
              <div className={dashboardStyles.quickStatsRow}>
                <span className={dashboardStyles.quickStatsLabel}>Paid invoices</span>
                <span className={dashboardStyles.quickStatsValue} aria-live="polite">{loading ? <span aria-label="Loading" className="inline-block h-4 w-8 animate-pulse rounded bg-slate-200 align-middle" /> : error ? "—" : kpis.paidCount}</span>
              </div>
              <div className={dashboardStyles.quickStatsRow}>
                <span className={dashboardStyles.quickStatsLabel}>Paid rate</span>
                <span className={dashboardStyles.quickStatsValue}>
                  {loading ? <span aria-label="Loading" className="inline-block h-4 w-10 animate-pulse rounded bg-slate-200 align-middle" /> : error ? "—" : `${kpis.totalInvoices > 0 ? ((kpis.paidCount / kpis.totalInvoices) * 100).toFixed(1) : 0}%`}
                </span>
              </div>
              <div className={dashboardStyles.quickStatsRow}>
                <span className={dashboardStyles.quickStatsLabel}>Average invoice</span>
                <span className={dashboardStyles.quickStatsValue}>
                  {loading ? <span aria-label="Loading" className="inline-block h-4 w-16 animate-pulse rounded bg-slate-200 align-middle" /> : error ? "—" : currencyFmt(kpis.totalInvoices > 0 ? (kpis.totalPaid + kpis.totalUnpaid) / kpis.totalInvoices : 0, "USD")}
                </span>
              </div>
            </div>
          </div>

          {/* quick actions */}
          <div className={dashboardStyles.cardContainer}>
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-sm font-semibold tracking-tight text-slate-900">Quick actions</h3>
                <p className="mt-1 text-xs text-slate-500">Common workspace tasks</p>
              </div>
              <div className={dashboardStyles.quickActionsContainer}>
                <button type="button" onClick={() => router.push("/app/create-invoice")} className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionBlue}`}>
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconBlue}`}>
                    <svg className="w-4 h-4 text-emerald-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14m-7-7h14" />
                    </svg>
                  </div>
                  <span className={dashboardStyles.quickActionText}>Create Invoice</span>
                </button>

                <button type="button" onClick={() => router.push("/app/invoices")} className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionGray}`}>
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconGray}`}>
                    <FileTextIcon className="w-4 h-4" />
                  </div>
                  <span className={dashboardStyles.quickActionText}>View All Invoices</span>
                </button>

                <button type="button" onClick={() => router.push("/app/business")} className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionGray}`}>
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconGray}`}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <span className={dashboardStyles.quickActionText}>Business Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={dashboardStyles.contentColumn}>
          <div className={dashboardStyles.cardContainerOverflow}>
            <div className={dashboardStyles.tableHeader}>
              <div className={dashboardStyles.tableHeaderContent}>
                <div>
                  <h3 className={dashboardStyles.tableTitle}>Recent invoices</h3>
                  <p className={dashboardStyles.tableSubtitle}>Your latest 5 invoices</p>
                </div>
                <button type="button" onClick={() => router.push("/app/invoices")} className={dashboardStyles.tableActionButton}>
                  View all
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14m-7-7l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className={dashboardStyles.tableContainer}>
              <table className={dashboardStyles.table}>
                <thead>
                  <tr className={dashboardStyles.tableHead}>
                    <th className={dashboardStyles.tableHeaderCell}>Client</th>
                    <th className={dashboardStyles.tableHeaderCell}>Amount</th>
                    <th className={dashboardStyles.tableHeaderCell}>Status</th>
                    <th className={dashboardStyles.tableHeaderCell}>Due Date</th>
                    <th className={dashboardStyles.tableHeaderCell}>Actions</th>
                  </tr>
                </thead>
                <tbody className={dashboardStyles.tableBody}>
                  {recent.map((inv) => {
                    const clientName = getClientName(inv);
                    const clientInitial = getClientInitial(inv);

                    return (
                      <tr key={inv.id} className={dashboardStyles.tableRow} onClick={() => openInvoice(inv)}>
                        <td className={dashboardStyles.tableCell}>
                          <div className='flex items-center gap-3'>
                            <div className={dashboardStyles.clientAvatar}>{clientInitial}</div>
                            <div>
                              <div className={dashboardStyles.clientInfo}>{clientName}</div>
                              <div className={dashboardStyles.clientSubInfo}>{inv.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className={dashboardStyles.amountCell}>{currencyFmt(inv.amount, inv.currency)}</div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <StatusBadge status={inv.status} size="default" showIcon={true} />
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className={dashboardStyles.dateCell}>{inv.dueDate ? formatDate(inv.dueDate) : "-"}</div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className='text-right'>
                            <button type="button" aria-label={`View invoice ${inv.id}`} onClick={(e) => { e.stopPropagation(); openInvoice(inv); }} className={dashboardStyles.actionButton}>
                              <EyeIcon className='w-4 h-4 group-hover/btn:scale-110 transition-transform' />
                               View
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete invoice ${inv.id}`}
                              title="Delete invoice"
                              disabled={Boolean(deletingInvoiceId)}
                              aria-busy={deletingInvoiceId === inv.id}
                              onClick={(event) => { event.stopPropagation(); setInvoiceToDelete(inv); }}
                              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 disabled:cursor-wait disabled:opacity-60"
                            >
                              {deletingInvoiceId === inv.id ? <LoadingSpinner /> : <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {loading && (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500">
                        <span role="status" aria-live="polite" className="inline-flex items-center gap-2"><LoadingSpinner /> Loading recent invoices…</span>
                      </td>
                    </tr>
                  )}
                  {/* if no invoices */}
                  {recent.length === 0 && !loading && !error &&(
                    <tr>
                      <td colSpan={5} className={dashboardStyles.emptyState}>
                          <div className={dashboardStyles.emptyStateText}>
                         <FileTextIcon
                         className={dashboardStyles.emptyStateIcon}
                         />
                         <div className={dashboardStyles.emptyStateMessage}>
                          No invoice yet
                         </div>
                         <button type="button" onClick={()=> router.push("/app/create-invoice")}
                          className={dashboardStyles.emptyStateAction}>
                            Create your first Invoice
                         </button>
                          </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(invoiceToDelete)}
        title="Delete invoice?"
        message={invoiceToDelete ? `Are you sure you want to delete invoice ${invoiceToDelete.id}? This action cannot be undone.` : ""}
        pending={Boolean(deletingInvoiceId)}
        onCancel={() => setInvoiceToDelete(null)}
        onConfirm={confirmDeleteInvoice}
      />
    </div>
  );
};

export default Dashboard;
