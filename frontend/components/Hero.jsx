"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, FileText, LayoutDashboard, ReceiptText, Settings2 } from "lucide-react";
import { SignedIn, SignedOut } from "@/context/AuthContext";
import { LoadingSpinner } from "@/components/LoadingIndicator";

const invoiceItems = [
  { name: "Product design sprint", detail: "4 days · Design services", amount: "$3,600.00" },
  { name: "Prototype handoff", detail: "1 project · Delivery", amount: "$1,800.00" },
];

export default function Hero() {
  const router = useRouter();
  const [navigating, setNavigating] = useState("");
  const startCreating = () => {
    setNavigating("invoice");
    router.push("/app/create-invoice");
  };
  const signUp = () => {
    setNavigating("signup");
    router.push("/signup");
  };

  return (
    <section className="border-b border-slate-200 bg-white pb-14 pt-28 md:pb-20 md:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-blue-800">
              AI-ASSISTED INVOICE CREATION
            </div>

            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-6xl lg:text-[4.25rem]">
              Professional invoices, without the busywork.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Describe the client and the work. PromptToInvoice turns your notes into an editable draft you can review, personalize, and export as a polished PDF.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <SignedOut>
                <button type="button" onClick={signUp} disabled={Boolean(navigating)} aria-busy={navigating === "signup"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-wait disabled:opacity-80">
                  {navigating === "signup" ? <><LoadingSpinner /> Opening sign up…</> : <>Create your first invoice <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
                </button>
              </SignedOut>
              <SignedIn>
                <button type="button" onClick={startCreating} disabled={Boolean(navigating)} aria-busy={navigating === "invoice"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-wait disabled:opacity-80">
                  {navigating === "invoice" ? <><LoadingSpinner /> Opening invoice…</> : <>Create an invoice <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
                </button>
              </SignedIn>
              <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                See how it works
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-600" /> Review every draft before saving</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-600" /> Keep your business branding consistent</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-slate-200 bg-slate-50 p-2.5 sm:p-4 lg:ml-auto">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="flex h-12 items-center justify-between border-b border-slate-200 bg-slate-50 px-4 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-700 text-white"><ReceiptText className="h-4 w-4" /></div>
                  <span className="text-xs font-semibold text-slate-800">PromptToInvoice</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500"><span className="hidden sm:inline">Northstar Studio</span><span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-[10px] font-semibold text-slate-700">NS</span></div>
              </div>

                  <div className="grid min-h-[370px] grid-cols-[48px_1fr] sm:grid-cols-[58px_1fr]">
                <aside className="flex flex-col items-center gap-5 border-r border-slate-100 bg-slate-50/70 py-5 text-slate-400" aria-label="Example application navigation">
                  <LayoutDashboard className="h-4 w-4" />
                  <FileText className="h-4 w-4 text-blue-700" />
                  <Settings2 className="h-4 w-4" />
                </aside>

                <div className="min-w-0 p-4 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Invoice draft</div>
                      <h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">INV-1048</h2>
                    </div>
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800">Draft</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-5 text-xs">
                    <div><div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Bill to</div><div className="mt-1.5 font-semibold text-slate-800">Morrow & Co.</div><div className="mt-0.5 text-slate-500">accounts@morrow.co</div></div>
                    <div className="text-right"><div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Due date</div><div className="mt-1.5 font-medium text-slate-800">14 days</div><div className="mt-0.5 text-slate-500">Net 14</div></div>
                  </div>

                  <div className="border-y border-slate-200">
                    <div className="grid grid-cols-[1fr_auto] gap-3 bg-slate-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Description</span><span>Amount</span></div>
                    {invoiceItems.map((item) => (
                      <div key={item.name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-slate-100 px-3 py-3">
                        <div className="min-w-0"><div className="truncate text-xs font-medium text-slate-800">{item.name}</div><div className="mt-0.5 text-[10px] text-slate-500">{item.detail}</div></div>
                        <span className="text-xs font-medium tabular-nums text-slate-700">{item.amount}</span>
                      </div>
                    ))}
                  </div>

                  <div className="ml-auto mt-4 max-w-[220px] space-y-2 text-xs">
                    <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>$5,400.00</span></div>
                    <div className="flex justify-between text-slate-500"><span>Tax</span><span>$0.00</span></div>
                    <div className="flex justify-between border-t border-slate-200 pt-2.5 text-sm font-semibold text-slate-900"><span>Total due</span><span>$5,400.00</span></div>
                  </div>

                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-slate-500">
              <span>Example invoice preview</span>
            </div>
          </div>
        </div>

        <div id="how-it-works" className="mt-16 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3 md:mt-20">
          {[
            { n: "01", title: "Describe the work", body: "Start with the client, project, and agreed price in your own words." },
            { n: "02", title: "Review the draft", body: "Check client details, line items, dates, and totals before saving." },
            { n: "03", title: "Make it yours", body: "Apply your business profile and export a clean PDF when ready." },
          ].map((step) => (
            <div key={step.n} className="flex gap-3">
              <span className="pt-0.5 text-xs font-semibold tabular-nums text-blue-700">{step.n}</span>
              <div><h3 className="text-sm font-semibold text-slate-900">{step.title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{step.body}</p></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
