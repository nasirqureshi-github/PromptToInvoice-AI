"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SignedOut, useAuth } from "@/context/AuthContext";
import { LoadingSpinner } from "@/components/LoadingIndicator";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const { isSignedIn } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (isSignedIn && window.location.pathname === "/") router.replace("/app/dashboard");
  }, [isSignedIn, router]);
  const nav = <nav aria-label="Main navigation"><a href="#how-it-works" onClick={() => setOpen(false)}>How it works</a><a href="#features" onClick={() => setOpen(false)}>Features</a><a href="#pricing" onClick={() => setOpen(false)}>Pricing</a></nav>;
  return <header className="landing-header"><div className="landing-wrap landing-nav"><Link href="/" className="brand-lockup" aria-label="PromptToInvoice home"><img src="/p-logo.png" alt=""/><span><b>PromptToInvoice</b><small>Invoice workspace</small></span></Link>{nav}<div className="nav-account"><SignedOut><button onClick={() => router.push("/login")}>Sign in</button><button className="landing-button" onClick={() => { setPending(true); router.push("/signup"); }} disabled={pending}>{pending ? <LoadingSpinner/> : null}Get started <ArrowRight size={16}/></button></SignedOut>{isSignedIn && <Link className="landing-button" href="/app/dashboard">Open workspace <ArrowRight size={16}/></Link>}</div><button className="mobile-nav-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>{open && <div className="mobile-nav-panel">{nav}<div className="mobile-nav-actions"><SignedOut><Link href="/login" onClick={() => setOpen(false)}>Sign in</Link><Link href="/signup" className="landing-button" onClick={() => setOpen(false)}>Get started <ArrowRight size={16}/></Link></SignedOut>{isSignedIn && <Link className="landing-button" href="/app/dashboard" onClick={() => setOpen(false)}>Open workspace</Link>}</div></div>}</header>;
}
