"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, BadgeCheck, Check, FileText, LayoutDashboard, ReceiptText, Settings2, Sparkles } from "lucide-react";
import { SignedIn, SignedOut } from "@/context/AuthContext";
import { LoadingSpinner } from "@/components/LoadingIndicator";

const invoiceItems = [
  { name: "Product design sprint", detail: "4 days · Design services", amount: "$3,600.00" },
  { name: "Prototype handoff", detail: "1 project · Delivery", amount: "$1,800.00" },
];

export default function Hero() {
  const router = useRouter();
  const [navigating, setNavigating] = useState("");
  const startCreating = () => { setNavigating("invoice"); router.push("/app/create-invoice"); };
  const signUp = () => { setNavigating("signup"); router.push("/signup"); };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f9fc]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-32 -top-48 h-[34rem] w-[34rem] rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -left-48 top-64 h-[28rem] w-[28rem] rounded-full bg-indigo-100/45 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-10 lg:pb-24 lg:pt-[5.5rem]">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-blue-800 shadow-sm shadow-blue-900/[0.03]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> A smarter way to invoice
            </div>

            <h1 className="mt-6 max-w-[660px] text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[4.35rem]">
              Invoices that feel as polished as <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 bg-clip-text text-transparent">your work.</span>
            </h1>
            <p className="mt-6 max-w-[570px] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Turn a simple description into a clear, editable invoice draft. Review every detail, add your business identity, and export a professional PDF.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <SignedOut>
                <button type="button" onClick={signUp} disabled={Boolean(navigating)} aria-busy={navigating === "signup"} className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(29,78,216,0.2)] transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-wait disabled:opacity-80">
                  {navigating === "signup" ? <LoadingSpinner /> : <FileText className="h-4 w-4" aria-hidden="true" />}
                  Create your first invoice
                  {navigating !== "signup" && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </SignedOut>
              <SignedIn>
                <button type="button" onClick={startCreating} disabled={Boolean(navigating)} aria-busy={navigating === "invoice"} className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(29,78,216,0.2)] transition hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-wait disabled:opacity-80">
                  {navigating === "invoice" ? <LoadingSpinner /> : <FileText className="h-4 w-4" aria-hidden="true" />}
                  Create an invoice
                  {navigating !== "invoice" && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </SignedIn>
              <a href="#how-it-works" className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white/80 px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white">
                See how it works <ArrowDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-600 sm:text-[13px]">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" /> Review before saving</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" /> Your brand, your details</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" /> Export to PDF</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/50 via-white/20 to-indigo-200/50 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_28px_80px_-30px_rgba(15,23,42,0.28)] sm:rounded-[1.35rem] sm:p-3">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="flex h-12 items-center justify-between border-b border-slate-200 bg-slate-50/90 px-4 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-700 text-white"><ReceiptText className="h-4 w-4" /></span>
                    <span className="text-xs font-semibold tracking-tight text-slate-800">PromptToInvoice</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500"><span className="hidden sm:inline">Example invoice</span><span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-[10px] font-semibold text-slate-700">NS</span></div>
                </div>

                <div className="grid min-h-[350px] grid-cols-[46px_1fr] sm:min-h-[390px] sm:grid-cols-[56px_1fr]">
                  <aside className="flex flex-col items-center gap-5 border-r border-slate-100 bg-slate-50/80 py-5 text-slate-400" aria-label="Example workspace navigation">
                    <LayoutDashboard className="h-4 w-4" /><FileText className="h-4 w-4 text-blue-700" /><Settings2 className="h-4 w-4" />
                  </aside>
                  <div className="min-w-0 p-4 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div><div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Invoice draft</div><h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">INV-1048</h2></div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Draft</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-5 text-xs">
                      <div><div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Bill to</div><div className="mt-1.5 font-semibold text-slate-800">Morrow &amp; Co.</div><div className="mt-0.5 text-slate-500">accounts@morrow.co</div></div>
                      <div className="text-right"><div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Due date</div><div className="mt-1.5 font-medium text-slate-800">14 days</div><div className="mt-0.5 text-slate-500">Net 14</div></div>
                    </div>
                    <div className="overflow-hidden rounded-lg border border-slate-200">
                      <div className="grid grid-cols-[1fr_auto] gap-3 bg-slate-50 px-3 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Description</span><span>Amount</span></div>
                      {invoiceItems.map((item) => <div key={item.name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-slate-100 px-3 py-3"><div className="min-w-0"><div className="truncate text-xs font-medium text-slate-800">{item.name}</div><div className="mt-0.5 text-[10px] text-slate-500">{item.detail}</div></div><span className="text-xs font-medium tabular-nums text-slate-700">{item.amount}</span></div>)}
                    </div>
                    <div className="ml-auto mt-4 max-w-[220px] space-y-2 text-xs">
                      <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>$5,400.00</span></div>
                      <div className="flex justify-between text-slate-500"><span>Tax</span><span>$0.00</span></div>
                      <div className="flex justify-between border-t border-slate-200 pt-2.5 text-sm font-semibold text-slate-900"><span>Total due</span><span>$5,400.00</span></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-[10px] text-slate-500 sm:px-5"><span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-3.5 w-3.5 text-emerald-600" /> Ready for your review</span><span>USD · Net 14</span></div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 shadow-lg sm:flex md:-left-7">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><Check className="h-4 w-4" /></span>
              <span><span className="block text-[11px] font-semibold text-slate-800">Every detail editable</span><span className="mt-0.5 block text-[10px] text-slate-500">You stay in control</span></span>
            </div>
          </div>
        </div>

        <div id="how-it-works" className="mt-16 grid gap-7 border-t border-slate-200/90 pt-8 sm:grid-cols-3 sm:gap-6 md:mt-20 md:pt-10">
          {[
            { n: "01", title: "Describe the work", body: "Start with the client, project, and agreed price in your own words." },
            { n: "02", title: "Review the draft", body: "Check client details, line items, dates, and totals before saving." },
            { n: "03", title: "Make it yours", body: "Apply your business profile and export a clean PDF when ready." },
          ].map((step) => <div key={step.n} className="flex gap-3.5"><span className="pt-0.5 font-mono text-xs font-semibold tabular-nums text-blue-700">{step.n}</span><div><h3 className="text-sm font-semibold text-slate-900">{step.title}</h3><p className="mt-1.5 max-w-sm text-sm leading-6 text-slate-500">{step.body}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}
