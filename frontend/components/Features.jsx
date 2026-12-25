"use client";

import React from "react";
import { BriefcaseBusiness, FileText, FolderOpen, RefreshCw } from "lucide-react";

const steps = [
  ["01", "Draft from a prompt", "Describe the client and the work. AI turns your notes into an invoice draft you can review and edit before saving."],
  ["02", "Review and adjust every line", "Edit quantities, tax rates, currency, or payment terms directly on the draft—nothing is saved until you approve it."],
  ["03", "Export with your business identity", "Apply your saved logo, bank details, and tax settings automatically, then export a clean PDF ready to send."],
];
const highlights = [
  [BriefcaseBusiness, "Saved business identity", "Store your logo, registered address, tax ID, and bank details once so every new draft starts complete."],
  [RefreshCw, "Tax & multi-currency", "Set default currencies, VAT or sales tax rates, and Net 7, Net 14, or Net 30 terms per client."],
  [FileText, "Print-ready PDF export", "Download clean, itemized PDFs with clear totals and payment instructions—no watermarks or clutter."],
  [FolderOpen, "Organized draft history", "Search past invoices by client or status, duplicate recurring retainers, and review drafts before finalizing."],
];

export default function Features() {
  return <>
    <section id="how-it-works" className="landing-process">
      <div className="landing-wrap">
        <div className="process-intro"><h2>From a quick work note<br/>to a client-ready PDF.</h2><p>Create a draft, check the details, and keep your invoices organized in one straightforward workspace.</p></div>
        <div className="process-grid"><img className="process-photo" src="/lady.png" alt="Designer preparing an invoice at her workspace"/><div className="process-steps">{steps.map(([number,title,body]) => <article className="process-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></div>
      </div>
    </section>
    <section id="features" className="landing-highlights"><div className="landing-wrap highlights-grid"><div className="highlights-intro"><h2>Every detail your client needs, ready to send.</h2><p>Beyond turning notes into line items, PromptToInvoice keeps your tax rules, payment terms, and business identity consistent across every invoice you issue.</p></div><div className="highlight-cards">{highlights.map(([Icon,title,body]) => <article key={title} className="highlight-card"><span><Icon size={18}/></span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
  </>;
}
