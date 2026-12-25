"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SignedIn, SignedOut } from "@/context/AuthContext";

export default function Footer() {
  return <>
    <section className="landing-cta"><div><h2>Send your next invoice<br/>in minutes, not an hour.</h2><p>Start with five free invoices every month. Write a quick note, check the numbers,<br className="hidden md:block"/> and export a clean PDF.</p></div><div className="landing-cta-actions"><SignedOut><Link href="/signup" className="cta-light-button">Create your first invoice <ArrowRight size={16}/></Link></SignedOut><SignedIn><Link href="/app/create-invoice" className="cta-light-button">Create your first invoice <ArrowRight size={16}/></Link></SignedIn><a href="#pricing" className="cta-outline-button">Compare plans</a></div></section>
    <footer className="landing-footer"><div className="landing-footer-top"><Link href="/" className="footer-brand"><img src="/p-logo.png" alt=""/>PromptToInvoice</Link><nav aria-label="Footer navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a><Link href="/login">Sign in</Link></nav></div><p>Clear, professional invoices from first draft to final PDF. © {new Date().getFullYear()} PromptToInvoice</p></footer>
  </>;
}
