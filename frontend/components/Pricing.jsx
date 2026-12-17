"use client";

import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import { pricingStyles, pricingCardStyles } from '@/assets/dummyStyles';
import { SignedIn, SignedOut, useAuth } from '@/context/AuthContext';
import { LoadingSpinner } from '@/components/LoadingIndicator';

const PricingCard = ({
   title,
  price,
  period,
  description,
  features = [],
  isPopular = false,
  isAnnual = false,
  delay = 0,
  onCtaClick,
  pending = false,

}) => (
   <div className={`${pricingCardStyles.card} ${
     isPopular ? pricingCardStyles.cardPopular : pricingCardStyles.cardRegular
   }`} style={{transitionDelay: `${delay}ms`}}
   >
    {isPopular && (
        <div className={pricingCardStyles.popularBadge}>
         <div className={pricingCardStyles.popularBadgeContent}>
            Most Popular
         </div>
        </div>
    )}
    {isPopular && <div className={pricingCardStyles.gradientOverlay}/>}
    <div className={pricingCardStyles.animatedBorder}></div>

    <div className={pricingCardStyles.content}>
     <div className={pricingCardStyles.header}>
       <h3 className={`${pricingCardStyles.title} ${
         isPopular ? pricingCardStyles.titlePopular : pricingCardStyles.titleRegular
       }`}
       >
       {title}
       </h3>
       <p className={pricingCardStyles.description}>{description}</p>
     </div>
     <div className={pricingCardStyles.priceContainer}>
        <div className={pricingCardStyles.priceWrapper}>
         <span className={`${pricingCardStyles.price}${
            isPopular ? pricingCardStyles.pricePopular : pricingCardStyles.priceRegular
         }`}
         >
          {price}
         </span>
         {period && (
            <span className={pricingCardStyles.period}>/{period}</span>
         )}
        </div>
        {isAnnual && (
            <div className={pricingCardStyles.annualBadge}>Save 20% annually</div>
        )}
     </div>
     <ul className={pricingCardStyles.featuresList}>
        {features.map((feature, index) => (
          <li key={index} className={pricingCardStyles.featureItem}>
            <div
              className={`
                ${pricingCardStyles.featureIcon}
                ${
                  isPopular
                    ? pricingCardStyles.featureIconPopular
                    : pricingCardStyles.featureIconRegular
                }
              `}
            >
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className={pricingCardStyles.featureText}>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA area: show different button/label depending on auth state */}
      <div style={{ marginTop: 12 }}>
        <SignedIn>
          <button
            type="button"
            onClick={() =>
              onCtaClick && onCtaClick({ title, isPopular, isAnnual })
            }
            disabled={pending}
            aria-busy={pending}
            className={`
              ${pricingCardStyles.ctaButton}
              ${
                isPopular
                  ? pricingCardStyles.ctaButtonPopular
                  : pricingCardStyles.ctaButtonRegular
              }
            `}
          >
            <span
              className={`
                ${pricingCardStyles.ctaButtonText}
                ${
                  isPopular
                    ? pricingCardStyles.ctaButtonTextPopular
                    : pricingCardStyles.ctaButtonTextRegular
                }
              `}
            >
              {pending && <LoadingSpinner />}
              Create invoice
            </span>
          </button>
        </SignedIn>

        <SignedOut>
          <button
            type="button"
            onClick={() =>
              onCtaClick &&
              onCtaClick(
                { title, isPopular, isAnnual },
                { openSignInFallback: true }
              )
            }
            disabled={pending}
            aria-busy={pending}
            className={`
              ${pricingCardStyles.ctaButton}
              ${pricingCardStyles.ctaButtonRegular}
            `}
          >
            <span className={pricingCardStyles.ctaButtonText}>
              {pending && <LoadingSpinner />}
              Sign in to create invoices
            </span>
          </button>
        </SignedOut>
      </div>
    </div>

{isPopular && (
    <>
     <div className={pricingCardStyles.cornerAccent1}></div>
     <div className={pricingCardStyles.cornerAccent2}></div>
    </>
)}
    </div>

)

const Pricing = () => {
    const [billingPeriod , setBillingPeriod] = useState("monthly");
    const [navigatingPlan, setNavigatingPlan] = useState("");
    const {isSignedIn} = useAuth();
    const router = useRouter();

     const plans = {
    monthly: [
      {
        title: "Starter",
        price: "$0",
        period: "month",
        description: "Perfect for freelancers and small projects",
        features: [
          "5 invoices per month",
          "AI-assisted invoice drafts",
          "Business profile settings",
          "Invoice preview and editing",
          "PDF export",
        ],
        isPopular: false,
        priceId: null, // Free plan - no Stripe price ID needed
      },
      {
        title: "Professional",
        price: "$29",
        period: "month",
        description: "For growing businesses and agencies",
        features: [
          "Unlimited invoices",
          "AI-assisted invoice drafts",
          "Business branding and logo",
          "Invoice search and status filters",
          "Tax and currency settings",
          "Preview and PDF export",
        ],
        isPopular: true,
        priceId: "price_professional_monthly", // Replace with your Stripe Price ID
      },
      {
        title: "Enterprise",
        price: "$99",
        period: "month",
        description: "For large organizations with custom needs",
        features: [
          "Everything in Professional",
          "Business profile and branding",
          "Invoice search and management",
          "Tax and currency settings",
          "PDF preview and export",
        ],
        isPopular: false,
        priceId: "price_enterprise_monthly", // Replace with your Stripe Price ID
      },
    ],
    annual: [
      {
        title: "Starter",
        price: "$0",
        period: "month",
        description: "Perfect for freelancers and small projects",
        features: [
          "5 invoices per month",
          "AI-assisted invoice drafts",
          "Business profile settings",
          "Invoice preview and editing",
          "PDF export",
        ],
        isPopular: false,
        isAnnual: false,
        priceId: null,
      },
      {
        title: "Professional",
        price: "$24",
        period: "month",
        description: "For growing businesses and agencies",
        features: [
          "Unlimited invoices",
          "AI-assisted invoice drafts",
          "Business branding and logo",
          "Invoice search and status filters",
          "Tax and currency settings",
          "Preview and PDF export",
        ],
        isPopular: true,
        isAnnual: true,
        priceId: "price_professional_annual", // Replace with your Stripe Price ID
      },
      {
        title: "Enterprise",
        price: "$79",
        period: "month",
        description: "For large organizations with custom needs",
        features: [
          "Everything in Professional",
          "Business profile and branding",
          "Invoice search and management",
          "Tax and currency settings",
          "PDF preview and export",
        ],
        isPopular: false,
        isAnnual: true,
        priceId: "price_enterprise_annual", // Replace with your Stripe Price ID
      },
    ],
  };
   const currentPlans = plans[billingPeriod];

   function handleCtaClick (planMeta , flags = {}) {
    setNavigatingPlan(planMeta.title);
    if(flags.openSignInFallback || !isSignedIn){
       router.push(`/login?from=${encodeURIComponent("/app/create-invoice")}`);
       return;
    }
    router.push("/app/create-invoice");
   }

  return (
    <section id='pricing' className={`${pricingStyles.section} scroll-mt-20`}>
    <div className={pricingStyles.bgElement1}></div>
     <div className={pricingStyles.bgElement2}></div>
      <div className={pricingStyles.bgElement3}></div>

      <div className={pricingStyles.container}>
        <div className={pricingStyles.headerContainer}>
         <div className={pricingStyles.badge}>
            <span className={pricingStyles.badgeDot}></span>
            <span className={pricingStyles.badgeText}>Transparent Pricing</span>
         </div>

         <h2 className={pricingStyles.title}>
             Plans that fit <span className={pricingStyles.titleGradient}>your workflow</span>
         </h2>
         <p className={pricingStyles.description}>
          Start with the free plan and compare monthly or annual options.
         </p>
         <div style={{marginTop: 12}} className={pricingStyles.billingToggle}>
           <button type="button" aria-pressed={billingPeriod === "monthly"} onClick={()=> setBillingPeriod("monthly")}
            className={`${pricingStyles.billingButton} ${
                billingPeriod === "monthly" ? pricingStyles.billingButtonActive
                : pricingStyles.billingButtonInactive
            }`}
            >
             Monthly
           </button>

           <button type="button" aria-pressed={billingPeriod === "annual"} onClick={()=> setBillingPeriod("annual")}
            className={`${pricingStyles.billingButton} ${
                billingPeriod === "annual" ? pricingStyles.billingButtonActive
                : pricingStyles.billingButtonInactive
            }`}
            >
             Annual
             <span className={pricingStyles.billingBadge}>Billed yearly</span>
           </button>
         </div>
        </div>

        <div className={pricingStyles.grid}>
        {currentPlans.map((plan, index)=>(
            <PricingCard key={plan.title} {...plan} delay={index * 100} pending={navigatingPlan === plan.title} onCtaClick={handleCtaClick} />
        ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
