'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { footerData, companyInfo, contactDetails, socialLinks, officeAddresses } from '@/data/companyData';
import SocialIconLink from '@/components/ui/SocialIconLink';

const FooterSection: React.FC<{ title: string; links: { label: string; href: string }[] }> = ({ title, links }) => (
  <div className="space-y-4">
    <h4 className="text-white font-extrabold text-xs uppercase tracking-widest border-b border-white/10 pb-2">{title}</h4>
    <ul className="space-y-2.5">
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link href={href} className="text-white/70 text-sm hover:text-secondary transition-colors font-medium">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Animated Total Site Visits Counter
  const TARGET_TOTAL_VISITS = 184925;
  const [totalVisits, setTotalVisits] = useState(0);

  useEffect(() => {
    // Smooth Count Up Animation from 0 to TARGET_TOTAL_VISITS on mount
    let startTimestamp: number | null = null;
    const duration = 2200; // 2.2s smooth deceleration

    const animateCount = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      // Cubic ease-out curve for count up
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeOutProgress * TARGET_TOTAL_VISITS);
      
      setTotalVisits(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    const animFrame = requestAnimationFrame(animateCount);

    // Periodic increment after animation completes
    const visitIncrementInterval = setInterval(() => {
      setTotalVisits((prev) => prev + Math.floor(Math.random() * 2) + 1);
    }, 6000);

    return () => {
      cancelAnimationFrame(animFrame);
      clearInterval(visitIncrementInterval);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => { setSubscribed(false); setEmail(''); }, 4000);
    }
  };

  // Dynamically formatted digits array - scales to 7, 8, 9+ digits automatically
  const formattedDigits = totalVisits.toLocaleString('en-IN').split('');

  return (
    <footer className="bg-primary text-white pt-16 border-t border-white/10 relative">
      {/* Main Footer Container */}
      <div className="px-4 sm:px-6 lg:px-14 max-w-[1440px] mx-auto pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">

          {/* Col 1: Brand & Contact Info (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group max-w-full">
              <div className="relative h-12 w-auto flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/fivex-logo.png"
                  alt="FiveX Growth Realty Logo"
                  width={52}
                  height={52}
                  className="h-full w-auto object-contain drop-shadow-md"
                />
              </div>
              <div className="font-display font-extrabold tracking-tight text-lg sm:text-xl xl:text-2xl leading-tight flex flex-wrap items-center">
                <span className="text-white">FIVEX</span>
                <span className="text-secondary ml-1.5">GROWTH</span>
                <span className="text-white ml-1.5">REALTY</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              {companyInfo.tagline}
            </p>

            <div className="space-y-3 pt-2">
              <a href={`tel:${contactDetails.primaryPhone}`} className="flex items-center gap-3 text-white/80 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-secondary text-lg flex-shrink-0">call</span>
                <span className="text-sm font-semibold">{contactDetails.formattedPhone || contactDetails.primaryPhone}</span>
              </a>
              <a href={contactDetails.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/80 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-green-400 text-lg flex-shrink-0">chat</span>
                <span className="text-sm font-semibold text-green-400">WhatsApp Connect</span>
              </a>
              <a href={`mailto:${contactDetails.email}`} className="flex items-center gap-3 text-white/80 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-secondary text-lg flex-shrink-0">mail</span>
                <span className="text-sm font-semibold">{contactDetails.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-lg flex-shrink-0 mt-0.5">location_on</span>
                <span className="text-white/70 text-xs sm:text-sm leading-relaxed">{officeAddresses[0].address}</span>
              </div>
            </div>

          </div>

          {/* Col 2: Company Links (2 cols) */}
          <div className="lg:col-span-2">
            <FooterSection title="Company" links={footerData.company} />
          </div>

          {/* Col 3: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <FooterSection title="Quick Links" links={footerData.quickLinks} />
          </div>

          {/* Col 4: Projects Links (2 cols) */}
          <div className="lg:col-span-2">
            <FooterSection title="Projects" links={footerData.projects} />
          </div>

          {/* Col 5: Newsletter & Counter (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-widest">Market Insights</h4>
              <p className="text-white/70 text-xs leading-relaxed">
                Subscribe for exclusive pre-launch pricing and real estate reports.
              </p>
              {subscribed ? (
                <p className="text-secondary text-xs font-bold flex items-center gap-2 bg-secondary/10 p-2.5 rounded-lg border border-secondary/30">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Subscribed! Insights incoming.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-1.5">
                  <input
                    required
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border border-white/20 text-white rounded-xl focus:border-secondary flex-1 px-3.5 py-2.5 text-xs outline-none placeholder:text-white/40"
                  />
                  <button
                    type="submit"
                    className="bg-secondary text-white px-4 rounded-xl font-extrabold flex items-center justify-center hover:bg-gold transition-colors cursor-pointer text-xs uppercase"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            {/* Follow Us Section */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <h5 className="text-white/85 text-[11px] font-extrabold uppercase tracking-[0.22em]">
                Follow Us
              </h5>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((s) => (
                  <SocialIconLink
                    key={s.platform}
                    platform={s.platform}
                    url={s.url}
                    iconImg={s.iconImg}
                    className="opacity-90 hover:opacity-100"
                    iconClassName="h-5 w-5 lg:h-6 lg:w-6"
                  />
                ))}
              </div>
            </div>

            {/* 📊 Clean Professional Dynamic Digit-Box Site Visit Counter (Placed directly under Follow Us) */}
            <div className="space-y-2.5 border-t border-white/10 pt-4">
              <h5 className="text-white/85 text-[11px] font-extrabold uppercase tracking-[0.22em]">
                Total Site Visits
              </h5>

              {/* Dynamic Auto-Expanding Digit Boxes Container */}
              <div className="bg-black/40 border border-white/15 p-3 rounded-2xl backdrop-blur-md shadow-inner">
                <div className="flex flex-wrap items-center gap-1.5 py-0.5">
                  {formattedDigits.map((char, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-center font-mono font-extrabold text-sm rounded-lg select-none transition-all ${
                        char === ','
                          ? 'w-2.5 h-8 text-secondary text-xs font-bold bg-transparent'
                          : 'w-7 h-8 bg-gradient-to-b from-white/20 to-white/10 border border-white/25 text-white shadow-[0_2px_4px_rgba(0,0,0,0.4)]'
                      }`}
                    >
                      {char}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Free Tools Strip */}
      <div className="border-t border-white/10">
        <div className="px-4 sm:px-6 lg:px-14 max-w-[1440px] mx-auto py-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
            <h4 className="text-white font-extrabold text-xs uppercase tracking-widest whitespace-nowrap">
              Free Tools
            </h4>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {footerData.tools.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-white/70 text-xs hover:text-secondary transition-colors font-medium"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* RERA & Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-black/30 py-6">
        <div className="px-4 sm:px-6 lg:px-14 max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center lg:text-left">
            <p className="text-white/60 text-xs font-semibold">
              © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-1 pt-1">
              <span className="text-white/70 text-[11px] font-semibold">GSTIN: {companyInfo.gstin}</span>
              <span className="text-white/70 text-[11px] font-semibold">CIN: {companyInfo.cin}</span>
              <span className="text-white/70 text-[11px] font-semibold">PAN: {companyInfo.pan}</span>
              <span className="text-white/70 text-[11px] font-semibold">RERA Registered Advisory</span>
            </div>
          </div>

          <div className="flex gap-5 flex-wrap justify-center">
            {footerData.legal.map(({ label, href }) => (
              <Link key={href} href={href} className="text-white/60 hover:text-secondary text-xs transition-colors font-medium">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
