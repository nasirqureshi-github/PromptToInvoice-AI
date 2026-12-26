"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, FileText, LockKeyhole, ReceiptText } from "lucide-react";
import { SignedIn, SignedOut } from "@/context/AuthContext";
import { LoadingSpinner } from "@/components/LoadingIndicator";

const sampleItems = [
  { title: "Product design sprint", detail: "4 days · Design services", amount: "$3,600.00" },
  { title: "Prototype handoff", detail: "1 project · Delivery", amount: "$1,800.00" },
];

export default function Hero() {
  const router = useRouter();
  const [navigating, setNavigating] = useState(false);
  const start = (path) => { setNavigating(true); router.push(path); };

  return <section className="landing-hero">
    <div className="landing-wrap landing-hero-grid">
      <div className="landing-hero-copy">
        <h1>Invoices that<br className="hidden xl:block" /> feel as polished<br className="hidden xl:block" /> as your work.</h1>
        <p>Describe the client and work in a quick AI prompt. PromptToInvoice turns your notes into an editable invoice draft ready to export as a clean PDF.</p>
        <div className="landing-actions">
          <SignedOut><button className="landing-button" onClick={() => start("/signup")} disabled={navigating}>{navigating ? <LoadingSpinner /> : null}Create your first invoice <ArrowRight size={17} /></button></SignedOut>
          <SignedIn><button className="landing-button" onClick={() => start("/app/create-invoice")} disabled={navigating}>{navigating ? <LoadingSpinner /> : null}Create your first invoice <ArrowRight size={17} /></button></SignedIn>
          <a className="landing-button landing-button-light" href="#how-it-works">See how it works</a>
        </div>
      </div>
      <div className="sample-window" role="img" aria-label="Example invoice workspace preview">
        <div className="sample-browser"><div className="sample-dots"><i/><i/><i/></div><div className="sample-url"><LockKeyhole size={12}/> app.prompttoinvoice.com/drafts/INV-1048</div><span className="sample-draft">Draft</span></div>
        <div className="sample-body">
          <div className="sample-prompt"><div className="sample-label-row"><b>AI Prompt</b><span>AI-ready</span></div><div className="sample-textarea">4-day product design sprint for Morrow &amp; Co. ($3,600) + prototype handoff ($1,800), Net 14</div><button className="sample-generate">Generate invoice <ArrowRight size={16}/></button><b className="sample-small-heading">Switch sample client</b><div className="sample-chips"><span>Morrow &amp; Co.</span><span>Northstar Labs</span><span>Finch Studio</span></div><div className="sample-profile"><span><BriefcaseBusiness size={16}/></span><div><b>Business profile</b><small>Logo &amp; tax details saved</small></div></div></div>
          <div className="sample-invoice"><div className="sample-invoice-top"><div><small>INVOICE</small><strong>INV-1048</strong></div><div className="sample-due"><small>DUE DATE</small><b>14 days</b><small>Net 14</small></div></div><div className="sample-bill"><small>BILL TO</small><b>Morrow &amp; Co.</b><span>accounts@morrow.co</span></div><div className="sample-table-head"><span>DESCRIPTION</span><span>AMOUNT</span></div>{sampleItems.map((item) => <div className="sample-line" key={item.title}><div><b>{item.title}</b><small>{item.detail}</small></div><span>{item.amount}</span></div>)}<div className="sample-total"><div><small>Total due (USD)</small><b>$5,400.00</b></div><button><ReceiptText size={15}/> Export PDF</button></div></div>
        </div>
      </div>
    </div>
  </section>;
}
