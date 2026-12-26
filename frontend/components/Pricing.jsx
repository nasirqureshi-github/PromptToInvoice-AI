"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const plans = {
  monthly: [
    { title: "Starter", price: "$0", description: "Perfect for freelancers and small projects", features: ["5 invoices per month", "AI-assisted invoice drafts", "Business profile settings", "Invoice preview and editing", "PDF export"], cta: "Get Started Free" },
    { title: "Professional", price: "$29", description: "For growing businesses and agencies", features: ["50 invoices per month", "AI-assisted invoice drafts", "Business branding and logo", "Invoice search and status filters", "Tax and currency settings", "Preview and PDF export"], popular: true, cta: "Get Started Now" },
    { title: "Enterprise", price: "$99", description: "For large organizations with custom needs", features: ["Everything in Professional", "Unlimited invoices", "Business profile and branding", "Invoice search and management", "Tax and currency settings", "PDF preview and export"], cta: "Get Started Now" },
  ],
  annual: [
    { title: "Starter", price: "$0", description: "Perfect for freelancers and small projects", features: ["5 invoices per month", "AI-assisted invoice drafts", "Business profile settings", "Invoice preview and editing", "PDF export"], cta: "Get Started Free" },
    { title: "Professional", price: "$24", description: "For growing businesses and agencies", features: ["50 invoices per month", "AI-assisted invoice drafts", "Business branding and logo", "Invoice search and status filters", "Tax and currency settings", "Preview and PDF export"], popular: true, cta: "Get Started Now" },
    { title: "Enterprise", price: "$79", description: "For large organizations with custom needs", features: ["Everything in Professional", "Unlimited invoices", "Business profile and branding", "Invoice search and management", "Tax and currency settings", "PDF preview and export"], cta: "Get Started Now" },
  ],
};

export default function Pricing() {
  const [period, setPeriod] = useState("monthly");
  const [pending, setPending] = useState(false);
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const start = () => { setPending(true); router.push(isSignedIn ? "/app/create-invoice" : `/login?from=${encodeURIComponent("/app/create-invoice")}`); };
  return <section id="pricing" className="landing-pricing"><div className="landing-wrap"><header className="pricing-heading"><h2>Plans that fit your workflow</h2><p>Start with the free plan and compare monthly or annual options.</p><div className="billing-toggle"><button aria-pressed={period === "monthly"} onClick={() => setPeriod("monthly")}>Monthly</button><button aria-pressed={period === "annual"} onClick={() => setPeriod("annual")}>Annual <span>Save 20%</span></button></div></header><div className="pricing-grid">{plans[period].map((plan) => <article className={`plan-card${plan.popular ? " plan-popular" : ""}`} key={plan.title}><div className="plan-title-row"><h3>{plan.title}</h3>{plan.popular && <span>Most popular</span>}</div><p className="plan-description">{plan.description}</p><div className="plan-price">{plan.price}<small>/month</small></div><ul>{plan.features.map((feature) => <li key={feature}><Check size={15}/>{feature}</li>)}</ul><button onClick={start} disabled={pending} className={plan.popular ? "landing-button" : "plan-button"}>{plan.cta}</button></article>)}</div></div></section>;
}
