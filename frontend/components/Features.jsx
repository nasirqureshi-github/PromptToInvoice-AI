"use client";

import React from "react";
import { Building2, FileText, ListFilter } from "lucide-react";

const productFeatures = [
  {
    number: "01",
    icon: FileText,
    eyebrow: "CREATE",
    title: "Draft from a prompt",
    description: "Describe the client and the work. AI turns your notes into an invoice draft you can review and edit before saving.",
    details: ["Client and line item details", "Editable invoice fields"],
  },
  {
    number: "02",
    icon: Building2,
    eyebrow: "PERSONALIZE",
    title: "Make it your invoice",
    description: "Keep your business information in one place, then add your logo, tax details, and payment terms to each invoice.",
    details: ["Business profile and branding", "Tax and currency settings"],
  },
  {
    number: "03",
    icon: ListFilter,
    eyebrow: "MANAGE",
    title: "Keep work organized",
    description: "Find invoices by client, date, or status. Open a clear preview and export a polished PDF when it is ready.",
    details: ["Search and status filters", "Preview and PDF export"],
  },
];

export default function Features() {
  return (
    <section id="features" className="border-y border-slate-200 bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">A clearer invoice workflow</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[2.75rem]">
              From the first note to the final PDF.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-600 md:justify-self-end md:text-lg md:leading-8">
            Create a draft, check the details, and keep your invoices organized in one straightforward workspace.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
          {productFeatures.map(({ number, icon: Icon, eyebrow, title, description, details }, index) => (
            <article
              key={number}
              className="saas-reveal group rounded-xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-6"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-slate-400">{number}</span>
              </div>
              <p className="mt-6 text-[11px] font-semibold tracking-[0.14em] text-slate-400">{eyebrow}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 sm:text-[1.35rem]">{title}</h3>
              <p className="mt-3 min-h-[5.5rem] text-sm leading-6 text-slate-600">{description}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <span className="h-1 w-1 rounded-full bg-blue-600" aria-hidden="true" />{detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
