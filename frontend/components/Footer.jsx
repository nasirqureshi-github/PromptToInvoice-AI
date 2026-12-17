"use client";

import React from "react";
import Link from "next/link";
import { ReceiptText } from "lucide-react";
import { footerStyles } from "@/assets/dummyStyles";

export default function Footer() {
  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.container}>
        <div className="flex items-center gap-3 text-center md:text-left">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white"><ReceiptText className="h-4 w-4" aria-hidden="true" /></span>
          <div>
            <div className="text-sm font-semibold tracking-tight text-slate-900">PromptToInvoice</div>
            <div className="mt-1 text-xs text-slate-500">Clear, professional invoices from first draft to final PDF.</div>
            <div className="mt-1.5 text-[10px] text-slate-400">© {new Date().getFullYear()} PromptToInvoice</div>
          </div>
        </div>
        <nav className={footerStyles.links} aria-label="Footer navigation">
          <a href="#features" className={footerStyles.link}>Features</a>
          <a href="#how-it-works" className={footerStyles.link}>How it works</a>
          <a href="#pricing" className={footerStyles.link}>Pricing</a>
          <Link href="/login" className={footerStyles.link}>Sign in</Link>
        </nav>
      </div>
    </footer>
  );
}
