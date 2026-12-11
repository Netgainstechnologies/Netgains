import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";

interface PricingProps {
  onNavigate?: (page: string) => void;
}

/* ─── Intersection reveal hook ─── */
function useInView(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function revealStyle(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(22px)",
    transition: `opacity 0.56s ease ${delay}s, transform 0.56s ease ${delay}s`,
  };
}

/* ═══════════════════════════════════════
   Pricing card
═══════════════════════════════════════ */
function PricingCard({
  plan,
  visible,
  delay,
  onContact,
}: {
  plan: {
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    popular: boolean;
    cta: string;
  };
  visible: boolean;
  delay: number;
  onContact: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const cardBg       = plan.popular ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.14)";
  const cardBgHover  = plan.popular ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.20)";
  const borderColor  = plan.popular ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.28)";
  const borderHover  = plan.popular ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.45)";

  return (
    <div
      className="relative rounded-2xl flex flex-col"
      style={{
        background: hovered ? cardBgHover : cardBg,
        border: `1px solid ${hovered ? borderHover : borderColor}`,
        boxShadow: plan.popular
          ? hovered
            ? "0 20px 60px rgba(0,96,180,0.28), 0 4px 16px rgba(0,0,0,0.3)"
            : "0 12px 40px rgba(0,96,180,0.18), 0 2px 10px rgba(0,0,0,0.25)"
          : hovered
            ? "0 12px 40px rgba(0,0,0,0.35)"
            : "0 2px 12px rgba(0,0,0,0.2)",
        transition: "background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, opacity 0.56s ease, transform 0.56s ease",
        ...revealStyle(visible, delay),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Popular glow accent */}
      {plan.popular && (
        <div
          className="absolute -top-px left-6 right-6 h-px rounded-full"
          style={{ background: "rgba(255,255,255,0.35)" }}
        />
      )}

      <div className="p-7 md:p-8 flex flex-col flex-1">
        {/* Badge */}
        {plan.popular && (
          <div className="flex items-center gap-1.5 mb-5">
            <Sparkles style={{ width: "0.8rem", height: "0.8rem", color: "#60a5fa" }} />
            <span
              className="text-xs font-semibold tracking-wide"
              style={{ color: "#60a5fa", letterSpacing: "0.06em" }}
            >
              Most Popular
            </span>
          </div>
        )}

        {/* Plan name */}
        <p
          className="font-bold mb-1"
          style={{
            fontSize: "1rem",
            letterSpacing: "0.1em",
            color: plan.popular ? "#93c5fd" : "rgba(255,255,255,0.88)",
            textTransform: "uppercase",
          }}
        >
          {plan.name}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-1">
          <span
            className="font-bold text-white"
            style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", letterSpacing: "-0.04em", lineHeight: 1 }}
          >
            {plan.price}
          </span>
        </div>
        <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.70)" }}>
          {plan.period}
        </p>

        {/* Description */}
        <p className="text-sm mb-7 leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
          {plan.description}
        </p>

        {/* Divider */}
        <div className="h-px mb-7" style={{ background: "rgba(255,255,255,0.15)" }} />

        {/* Features */}
        <ul className="space-y-3.5 flex-1 mb-8" role="list">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span
                className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: plan.popular ? "rgba(0,96,180,0.5)" : "rgba(255,255,255,0.18)",
                  border: `1px solid ${plan.popular ? "rgba(0,96,180,0.7)" : "rgba(255,255,255,0.28)"}`,
                }}
              >
                <Check
                  style={{
                    width: "0.55rem",
                    height: "0.55rem",
                    color: plan.popular ? "#93c5fd" : "rgba(255,255,255,0.85)",
                  }}
                  aria-hidden="true"
                />
              </span>
              <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.88)" }}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className="group w-full flex items-center justify-center gap-2 rounded-xl py-3 px-5 text-sm font-semibold transition-all duration-220 cursor-pointer"
          style={{
            background: plan.popular ? "#0060b4" : "rgba(255,255,255,0.12)",
            color: plan.popular ? "#ffffff" : "rgba(255,255,255,0.90)",
            border: `1px solid ${plan.popular ? "#0060b4" : "rgba(255,255,255,0.22)"}`,
            letterSpacing: "-0.01em",
          }}
          aria-label={`Request pricing for ${plan.name} plan`}
          onClick={onContact}
          onMouseEnter={e => {
            const el = e.currentTarget;
            el.style.background = plan.popular ? "#004e96" : "rgba(255,255,255,0.20)";
            el.style.borderColor = plan.popular ? "#004e96" : "rgba(255,255,255,0.32)";
            el.style.color = "#ffffff";
          }}
          onMouseLeave={e => {
            const el = e.currentTarget;
            el.style.background = plan.popular ? "#0060b4" : "rgba(255,255,255,0.12)";
            el.style.borderColor = plan.popular ? "#0060b4" : "rgba(255,255,255,0.22)";
            el.style.color = plan.popular ? "#ffffff" : "rgba(255,255,255,0.90)";
          }}
        >
          Request Current Pricing
          <ArrowRight
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            style={{ width: "0.85rem", height: "0.85rem" }}
          />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   Main export
═══════════════════════════════════════ */
export function Pricing({ onNavigate }: PricingProps) {
  const handleContactNavigation = () => {
    onNavigate?.("contact?service=officeconnect");
  };

  const header = useInView();
  const cards  = useInView(0.06);
  const footer = useInView();

  const plans = [
    {
      name: "Starter",
      //price: "₹399",
      //period: "per user / month",
      description: "Perfect for small teams getting started with professional email and collaboration.",
      features: [
        "5 GB storage per user",
        "Custom domain email",
        "Web & mobile access",
        "Basic spam protection",
        "Email support",
      ],
      popular: false,
      cta: "Start Free Trial",
    },
    {
      name: "Professional",
      //price: "₹799",
      //period: "per user / month",
      description: "The most popular choice for growing businesses that need the full suite.",
      features: [
        "50 GB storage per user",
        "Custom domain email",
        "Web & mobile access",
        "Advanced spam protection",
        "Calendar & contacts sync",
        "Email archiving",
        "Priority support",
      ],
      popular: true,
      cta: "Get Started",
    },
    {
      name: "Enterprise",
      //price: "₹1,599",
      //period: "per user / month",
      description: "For large teams with advanced security, compliance, and dedicated support needs.",
      features: [
        "Unlimited storage",
        "Custom domain email",
        "Web & mobile access",
        "Enterprise security",
        "Advanced collaboration",
        "Compliance & archiving",
        "Dedicated account manager",
        "24/7 phone support",
      ],
      popular: false,
      cta: "Contact Sales",
    },
  ];

  return (
    <>
      <section
        id="pricing"
        className="relative overflow-hidden"
        style={{
          background: "#1C3347",
          paddingTop: "clamp(3.5rem, 7vw, 5.5rem)",
          paddingBottom: "clamp(3.5rem, 7vw, 5.5rem)",
        }}
      >
        {/* Hidden SEO structured data — preserved exactly */}
        <table
          className="sr-only"
          itemScope
          itemType="https://schema.org/OfferCatalog"
        >
          <caption>OfficeConnect Pricing Plans</caption>
          <thead>
            <tr>
              <th>Plan</th>
              <th>Value Proposition</th>
              <th>Features</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan, index) => (
              <tr
                key={index}
                itemScope
                itemType="https://schema.org/Offer"
                itemProp="itemListElement"
              >
                <td itemProp="name">{plan.name}</td>
                <td itemProp="description">Volume Discounts Available</td>
                <td>{plan.features.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Subtle radial ambient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "none",
          }}
        />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

          {/* Header */}
          <div className="max-w-2xl mb-14 md:mb-16" ref={header.ref} style={revealStyle(header.visible)}>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: "#60a5fa", letterSpacing: "0.12em" }}
            >
              Pricing
            </p>
            <h2
              className="font-bold text-white mb-5"
              style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
            >
              Transparent pricing for{" "}
              <span style={{ color: "#0060B4" }}>every business</span>
            </h2>
            <p
              className="leading-relaxed"
              style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)", color: "rgba(255,255,255,0.70)" }}
            >
              Choose the plan that fits your team. All plans include flexible terms,
              seamless setup, and enterprise support.
            </p>
          </div>

          {/* Pricing cards */}
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-12 md:mb-14"
            ref={cards.ref}
          >
            {plans.map((plan, i) => (
              <PricingCard
                key={plan.name}
                plan={plan}
                visible={cards.visible}
                delay={0.07 + i * 0.09}
                onContact={handleContactNavigation}
              />
            ))}
          </div>

          {/* Footer note */}
          <div
            ref={footer.ref}
            style={revealStyle(footer.visible, 0.1)}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8"
            {...{ style: {
              ...revealStyle(footer.visible, 0.1),
              borderTop: "1px solid rgba(255,255,255,0.15)",
              paddingTop: "2rem",
            }}}
          >
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
              All plans include SSL encryption, spam filtering, and easy onboarding.
            </p>
            <button
              className="text-sm font-semibold flex items-center gap-1.5 transition-colors duration-200 cursor-pointer flex-shrink-0"
              style={{ color: "#60a5fa" }}
              onClick={() => onNavigate?.("contact?service=OfficeConnect")}
              onMouseEnter={e => (e.currentTarget.style.color = "#93c5fd")}
              onMouseLeave={e => (e.currentTarget.style.color = "#60a5fa")}
            >
              Need a custom plan?
              <ArrowRight style={{ width: "0.8rem", height: "0.8rem" }} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

// import { Check } from "lucide-react";
// import { Button } from "../ui/button";
// import { Card } from "../ui/card";
// import { Badge } from "../ui/badge";

// interface PricingProps {
//   onNavigate?: (page: string) => void;
// }

// export function Pricing({ onNavigate }: PricingProps) {
//   const handleContactNavigation = () => {
//     onNavigate?.('contact?service=officeconnect');
//   };

//   const plans = [
//     {
//       name: "Starter",
//       price: "₹399",
//       period: "per user/month",
//       description: "Perfect for small teams getting started",
//       features: [
//         "5GB storage per user",
//         "Custom domain email",
//         "Web & mobile access",
//         "Basic spam protection",
//         "Email support"
//       ],
//       popular: false,
//       cta: "Start Free Trial"
//     },
//     {
//       name: "Professional",
//       price: "₹799",
//       period: "per user/month",
//       description: "Most popular for growing businesses",
//       features: [
//         "50GB storage per user",
//         "Custom domain email",
//         "Web & mobile access",
//         "Advanced spam protection",
//         "Calendar & contacts sync",
//         "Email archiving",
//         "Priority support"
//       ],
//       popular: true,
//       cta: "Get Started"
//     },
//     {
//       name: "Enterprise",
//       price: "₹1,599",
//       period: "per user/month",
//       description: "For large teams with advanced needs",
//       features: [
//         "Unlimited storage",
//         "Custom domain email",
//         "Web & mobile access",
//         "Enterprise security",
//         "Advanced collaboration",
//         "Compliance & archiving",
//         "Dedicated account manager",
//         "24/7 phone support"
//       ],
//       popular: false,
//       cta: "Contact Sales"
//     }
//   ];

//   return (
//     <section id="pricing" className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
//       <div className="max-w-7xl mx-auto">
//   {/* Section Header */}
//   <div className="text-center mb-12 md:mb-16 space-y-4">
//     <h2 className="text-3xl md:text-4xl lg:text-5xl text-slate-900">
//       Transparent Pricing for Every Business
//     </h2>
//     <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
//       Choose the plan that fits your needs. All plans include flexible terms and enterprise support.
//     </p>
//   </div>

//   {/* Structured Data Table (Hidden, SEO-safe, no numeric prices) */}
//   <table
//     className="sr-only"
//     itemScope
//     itemType="https://schema.org/OfferCatalog"
//   >
//     <caption>OfficeConnect Pricing Plans</caption>
//     <thead>
//       <tr>
//         <th>Plan</th>
//         <th>Value Proposition</th>
//         <th>Features</th>
//       </tr>
//     </thead>
//     <tbody>
//       {plans.map((plan, index) => (
//         <tr
//           key={index}
//           itemScope
//           itemType="https://schema.org/Offer"
//           itemProp="itemListElement"
//         >
//           <td itemProp="name">{plan.name}</td>
//           <td itemProp="description">Volume Discounts Available</td>
//           <td>{plan.features.join(", ")}</td>
//         </tr>
//       ))}
//     </tbody>
//   </table>

//   {/* Visual Card Layout */}
//   <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
//     {plans.map((plan, index) => (
//       <Card
//         key={index}
//         className={`p-6 md:p-8 relative transition-all duration-200 flex flex-col ${
//           plan.popular
//             ? "border-2 border-blue-600 shadow-xl md:scale-105"
//             : "border border-slate-200 hover:shadow-lg"
//         }`}
//       >
//         {plan.popular && (
//           <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1">
//             Most Popular
//           </Badge>
//         )}

//         {/* Card Header */}
//         <div className="text-center mb-6">
//           <h3 className="text-xl md:text-2xl text-slate-900 mb-2">
//             {plan.name}
//           </h3>
//           <p className="text-slate-600 text-sm mb-6">
//             {plan.description}
//           </p>

//           {/* Pricing Label (Text-only, no numbers) */}
//           <div className="mb-2">
//             <span className="text-4xl md:text-5xl text-slate-900">
//               {plan.priceLabel}
//             </span>
//           </div>

//           <p className="text-slate-600 text-sm">
//             Volume discounts • Custom billing options
//           </p>
//         </div>

//         {/* Features */}
//         <ul className="space-y-4 mb-8 flex-1" role="list">
//           {plan.features.map((feature, featureIndex) => (
//             <li key={featureIndex} className="flex items-start gap-3">
//               <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
//                 <Check
//                   className="w-3 h-3 text-green-600"
//                   aria-hidden="true"
//                 />
//               </div>
//               <span className="text-slate-700 text-sm md:text-base">
//                 {feature}
//               </span>
//             </li>
//           ))}
//         </ul>

//         {/* CTA */}
//         <Button
//           className="w-full transition-all duration-200 cursor-pointer hover:scale-105 bg-green-600 hover:bg-green-700 text-white border-2 border-green-600 hover:border-green-700 shadow-md hover:shadow-lg"
//           size="lg"
//           aria-label={`Request pricing for ${plan.name} plan`}
//           onClick={handleContactNavigation}
//         >
//           Request Current Pricing
//         </Button>
//       </Card>
//     ))}
//   </div>

//   {/* Footer Note */}
//   <p className="text-center text-slate-600 mt-8 md:mt-12 text-sm md:text-base">
//     All plans include SSL encryption, spam filtering, and migration assistance.
//     <span 
//       className="text-blue-600 hover:underline cursor-pointer ml-1"
//       onClick={() => onNavigate?.("contact?service=OfficeConnect")}
//     >
//       Need a custom plan?
//     </span>
//   </p>
// </div>

//     </section>
//   );
// }