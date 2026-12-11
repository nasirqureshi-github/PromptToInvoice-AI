"use client";

import React from "react";
import { footerStyles } from "@/assets/dummyStyles";

export default function Footer() {
  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.container}>
        <div className="text-center md:text-left">
          <div className="text-sm font-semibold tracking-tight text-slate-900">PromptToInvoice</div>
          <div className="mt-1 text-xs text-slate-500">Clear, professional invoices from first draft to final PDF.</div>
          <div className="mt-2 text-xs text-slate-400">© {new Date().getFullYear()} PromptToInvoice</div>
        </div>
        <nav className={footerStyles.links} aria-label="Footer navigation">
          <a href="#features" className={footerStyles.link}>Features</a>
          <a href="#pricing" className={footerStyles.link}>Pricing</a>
          <a href="/login" className={footerStyles.link}>Sign in</a>
        </nav>
      </div>
    </footer>
  );
}
