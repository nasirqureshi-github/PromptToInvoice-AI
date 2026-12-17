"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, FileText, Menu, ReceiptText, X } from "lucide-react";
import { SignedOut, useAuth } from "@/context/AuthContext";
import { LoadingSpinner } from "@/components/LoadingIndicator";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [navigatingTo, setNavigatingTo] = useState("");
  const { isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      const pathname = window.location.pathname || "/";
      if (pathname === "/login" || pathname === "/signup" || pathname.startsWith("/auth") || pathname === "/") {
        router.replace("/app/dashboard");
      }
    }
  }, [isSignedIn, router]);

  function navigateTo(path, destination) {
    setNavigatingTo(destination);
    setOpen(false);
    router.push(path);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 shadow-[0_1px_8px_rgba(15,23,42,0.03)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-10">
          <Link href="/" className="group inline-flex items-center gap-3 rounded-md" aria-label="PromptToInvoice home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-indigo-600 text-white shadow-[0_5px_12px_rgba(37,99,235,0.2)] transition-transform group-hover:-translate-y-0.5">
              <ReceiptText className="h-[19px] w-[19px]" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-[-0.035em] text-slate-950">PromptToInvoice</span>
              <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.19em] text-slate-400">Invoice workspace</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            <a href="#features" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-700">Features</a>
            <a href="#how-it-works" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-700">How it works</a>
            <a href="#pricing" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-700">Pricing</a>
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <SignedOut>
            <button type="button" onClick={() => navigateTo("/login", "login")} disabled={Boolean(navigatingTo)} aria-busy={navigatingTo === "login"} className="inline-flex h-10 items-center gap-2 rounded-lg px-4 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 disabled:cursor-wait">
              {navigatingTo === "login" && <LoadingSpinner />}
              Sign in
            </button>
            <button type="button" onClick={() => navigateTo("/signup", "signup")} disabled={Boolean(navigatingTo)} aria-busy={navigatingTo === "signup"} className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-700 px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait">
              {navigatingTo === "signup" ? <LoadingSpinner /> : <FileText className="h-4 w-4" aria-hidden="true" />}
              Get started
              {navigatingTo !== "signup" && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </SignedOut>
          {isSignedIn && <Link href="/app/dashboard" className="inline-flex h-10 items-center rounded-lg bg-slate-950 px-4 text-[13px] font-semibold text-white transition hover:bg-slate-800">Open workspace <ArrowRight className="ml-2 h-3.5 w-3.5" /></Link>}
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
        <nav className="mx-auto flex max-w-7xl flex-col gap-1" aria-label="Mobile navigation">
          <a href="#features" onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">How it works</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">Pricing</a>
          <div className="mt-2 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            <SignedOut>
              <button type="button" onClick={() => navigateTo("/login", "login")} disabled={Boolean(navigatingTo)} aria-busy={navigatingTo === "login"} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700">{navigatingTo === "login" && <LoadingSpinner />}Sign in</button>
              <button type="button" onClick={() => navigateTo("/signup", "signup")} disabled={Boolean(navigatingTo)} aria-busy={navigatingTo === "signup"} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 text-sm font-semibold text-white">{navigatingTo === "signup" && <LoadingSpinner />}Get started</button>
            </SignedOut>
            {isSignedIn && <Link href="/app/dashboard" onClick={() => setOpen(false)} className="col-span-2 inline-flex h-11 items-center justify-center rounded-lg bg-slate-950 text-sm font-semibold text-white">Open workspace</Link>}
          </div>
        </nav>
      </div>}
    </header>
  );
}
