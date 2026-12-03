import React, { useState, useRef } from 'react';
import { Check, Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';

interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  priceOneTime: string;
  priceMonthly: string;
  tagline: string;
  features: string[];
  popular?: boolean;
  serviceKey: string;
}

const PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'STARTER / LANDING',
    priceOneTime: '$250',
    priceMonthly: '$70/mo',
    tagline: 'Ideal for single-product Shopify launches, brand landing pages, and small business sites.',
    features: [
      'Custom Shopify or WordPress 1-Page Layout',
      'Fully Mobile Responsive & Fast Loading',
      'Essential On-Page SEO & Analytics Setup',
      'Hero Section & Conversion CTA Blocks',
      'Standard Payment & Contact Form Setup',
      '7 Days Fast Delivery Guarantee',
      '14 Days Post-Launch Support',
    ],
    serviceKey: 'Shopify Website Design',
  },
  {
    id: 'redesign',
    name: 'WEBSITE & STORE REDESIGN',
    badge: 'HIGH CONVERSION',
    priceOneTime: '$500',
    priceMonthly: '$140/mo',
    tagline: 'Transform your existing sluggish or outdated site into a modern, high-converting store.',
    features: [
      'Complete Visual & UI/UX Design Facelift',
      'Shopify or WordPress Theme Modernization',
      'Mobile Responsiveness & Speed Optimization (85+)',
      'Conversion Rate Optimization (CRO) Tweaks',
      'Improved Navigation & Product Page Layouts',
      'Content, Products & Media Asset Migration',
      '7-10 Days Delivery + 14 Days Support',
    ],
    serviceKey: 'Website Redesign & CRO',
  },
  {
    id: 'growth',
    name: 'SHOPIFY ECOMMERCE GROWTH',
    badge: 'MOST POPULAR',
    popular: true,
    priceOneTime: '$1,000',
    priceMonthly: '$280/mo',
    tagline: 'Complete high-converting Shopify store customized to turn visitors into repeat buyers.',
    features: [
      'Bespoke Shopify / Ecommerce Architecture',
      'Custom Product Pages with Upsell & Cross-sells',
      'Mobile-First Touch & Speed Optimization (90+)',
      'Custom Brand Banners, Icons & Visual Assets',
      'Payment Gateways, Shipping Rates & Currencies',
      'Email Marketing & Abandoned Cart Integration',
      '14 Days Delivery + 30 Days Free Dedicated Support',
    ],
    serviceKey: 'Ecommerce Website Design',
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE & AI ECOSYSTEM',
    badge: 'FULL AI AUTOMATION',
    priceOneTime: '$2,500',
    priceMonthly: '$650/mo',
    tagline: 'Full-stack custom web platform integrated with custom WhatsApp AI Chatbot assistant.',
    features: [
      'Advanced Web App or Large Store Infrastructure',
      'WhatsApp AI Chatbot for Automated Sales & Support',
      'Advanced Conversion Optimization & Funnels',
      'Interactive 3D Elements & Smooth Motion FX',
      'CRM, ERP & Custom API Integration',
      'VIP Priority Support & Monthly Consultations',
      'Dedicated 21 Days Timeline with VIP Access',
    ],
    serviceKey: 'WhatsApp AI Chatbot & Automation',
  },
];

// Helper hook for 3D cursor tilt movement on cards
const TiltCard: React.FC<{
  plan: PricingPlan;
  isMonthly: boolean;
  onSelectPlan: (serviceKey: string, planName?: string) => void;
}> = ({ plan, isMonthly, onSelectPlan }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rx = ((y - centerY) / centerY) * -8;
    const ry = ((x - centerX) / centerX) * 8;

    setRotateX(rx);
    setRotateY(ry);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.2,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 h-full transition-all duration-200 ease-out"
    >
      <div
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`,
          transition: 'transform 0.15s cubic-bezier(0.1, 1, 0.1, 1)',
        }}
        className={`relative h-full rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between preserve-3d transition-all duration-300 ${
          plan.popular
            ? 'bg-gradient-to-b from-[#0e1f1d] via-[#0a1617] to-[#07090b] border-2 border-[#0eb0a4] shadow-[0_10px_40px_rgba(14,176,164,0.25)]'
            : 'bg-[#0d1113] border border-white/10 hover:border-[#0eb0a4]/50 shadow-xl hover:shadow-2xl'
        }`}
      >
        {/* Interactive 3D Specular Glare Overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(14, 176, 164, ${glarePos.opacity}), transparent 60%)`,
          }}
        />

        <div>
          {/* Header & Badges */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="font-mono text-[11px] font-extrabold tracking-widest text-[#0eb0a4] uppercase">
              {plan.id.toUpperCase()}
            </span>
            {plan.badge && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#034A46] text-white border border-[#0eb0a4]/80 text-[9px] font-mono font-bold tracking-wider uppercase shadow-sm">
                <Sparkles className="w-2.5 h-2.5 text-[#0eb0a4]" />
                {plan.badge}
              </span>
            )}
          </div>

          {/* Plan Name */}
          <h3 className="font-montserrat text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2 min-h-[44px] flex items-center">
            {plan.name}
          </h3>

          {/* Description */}
          <p className="font-montserrat text-[14px] text-slate-400 leading-relaxed min-h-[64px]">
            {plan.tagline}
          </p>

          {/* Highlighted Price Card Container */}
          <div className="my-5 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-center items-start gap-1">
            <div className="flex items-baseline gap-1.5 w-full justify-between">
              <span className="font-mono text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isMonthly ? plan.priceMonthly : plan.priceOneTime}
              </span>
              <span className="font-mono text-[10px] font-bold text-[#0eb0a4] uppercase px-2 py-0.5 rounded bg-[#034A46]/50 border border-[#0eb0a4]/30">
                {isMonthly ? 'Retainer' : 'Fixed Rate'}
              </span>
            </div>
            <p className="font-montserrat text-[14px] text-slate-400 mt-1">
              {isMonthly ? 'Billed monthly • Cancel anytime' : 'One-time payment • Milestone billing'}
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-3 mb-6">
            <p className="font-montserrat text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">
              WHAT’S INCLUDED:
            </p>
            {plan.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <div className="w-4 h-4 rounded-full bg-[#034A46]/60 border border-[#0eb0a4] flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-2.5 h-2.5 text-[#0eb0a4]" />
                </div>
                <span className="font-montserrat text-[14px] text-slate-300 leading-snug">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onSelectPlan(plan.serviceKey, plan.name)}
          className={`w-full py-3.5 px-4 rounded-xl font-montserrat font-bold text-[14px] tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md ${
            plan.popular
              ? 'bg-[#0eb0a4] text-[#07090b] hover:bg-white font-black shadow-[0_0_20px_rgba(14,176,164,0.4)]'
              : 'bg-[#141b1d] border border-white/15 text-white hover:bg-[#034A46] hover:border-[#0eb0a4]'
          }`}
          data-cursor="hover"
        >
          <span>BOOK THIS PACKAGE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const PricingSection: React.FC<{
  onSelectPlanBooking: (serviceKey: string, planName?: string) => void;
}> = ({ onSelectPlanBooking }) => {
  const [isMonthly, setIsMonthly] = useState(false);

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#07090b] relative overflow-hidden border-b border-white/10 text-white section-defer">
      {/* Background glow effects */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(3,74,70,0.2), transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101416] border border-white/10 text-xs font-extrabold tracking-widest text-[#0eb0a4] uppercase font-montserrat">
            <Zap className="w-3.5 h-3.5" />
            TRANSPARENT PRICING
          </div>

          <h2 className="font-montserrat text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-white leading-snug sm:leading-tight text-balance">
            Simple, Transparent Investment Plans.
          </h2>

          <p className="font-montserrat text-[14px] sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Choose a fixed project rate or flexible monthly retainer. Every plan includes complete source code, mobile optimization, conversion strategy, and dedicated support.
          </p>

          {/* Billing Switcher */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#0e1214] border border-white/15 mt-4">
            <button
              onClick={() => setIsMonthly(false)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                !isMonthly
                  ? 'bg-[#034A46] text-white border border-[#0eb0a4] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              PROJECT FIXED RATE
            </button>
            <button
              onClick={() => setIsMonthly(true)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isMonthly
                  ? 'bg-[#034A46] text-white border border-[#0eb0a4] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>MONTHLY RETAINER</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0eb0a4]/20 text-[#0eb0a4]">SAVE 15%</span>
            </button>
          </div>
        </div>

        {/* 3D Cursor Movement Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-14">
          {PLANS.map((plan) => (
            <TiltCard
              key={plan.id}
              plan={plan}
              isMonthly={isMonthly}
              onSelectPlan={onSelectPlanBooking}
            />
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="p-6 rounded-2xl bg-[#0e1214] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#034A46]/40 border border-[#0eb0a4] text-[#0eb0a4] flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-montserrat font-bold text-white text-base">
                100% Satisfaction & On-Time Guarantee
              </h4>
              <p className="font-montserrat text-[14px] sm:text-base text-slate-400 mt-0.5">
                Clear milestones, weekly progress demos, and fixed quotes with zero surprise charges.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/18194867523?text=Hello%20Solomon,%20I'm%20interested%20in%20a%20custom%20quote%20for%20my%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#141b1d] border border-white/15 text-[14px] font-montserrat font-bold text-slate-200 hover:text-white hover:border-[#0eb0a4] transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            NEED A CUSTOM ENTERPRISE QUOTE?
          </a>
        </div>

      </div>
    </section>
  );
};

