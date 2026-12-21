import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { AppLink } from './AppLink';
import { Download, Eye, ShieldCheck, Mail } from 'lucide-react';

const linkClass = 'hover:text-white transition-colors';

interface DailySiteMetrics {
  day: string;
  visits: number;
  downloads: number;
  totalVisits: number;
}

export const Footer: React.FC = () => {
  const { categories, currentView, selectedProductId, selectedCategoryId } = useApp();
  const topCategories = categories.filter((category) => category.templateCount > 0).slice(0, 4);
  const [metrics, setMetrics] = useState<DailySiteMetrics | null>(null);

  useEffect(() => {
    let active = true;

    const refreshMetrics = async () => {
      try {
        const response = await fetch('/api/metrics/today', { cache: 'no-store' });
        if (!response.ok) return;
        const data = (await response.json()) as DailySiteMetrics;
        if (active) setMetrics(data);
      } catch {
        // Keep the counters at their last successful values if the network is unavailable.
      }
    };

    const trackVisit = async () => {
      if (currentView === 'admin-dashboard') {
        await refreshMetrics();
        return;
      }
      try {
        let visitorId = '';
        try {
          visitorId = localStorage.getItem('ge_site_visitor_id') || '';
          if (!/^[a-f0-9-]{36}$/i.test(visitorId)) {
            visitorId = crypto.randomUUID();
            localStorage.setItem('ge_site_visitor_id', visitorId);
          }
        } catch {
          // If browser storage is unavailable, do not inflate the public counter.
          await refreshMetrics();
          return;
        }
        const response = await fetch('/api/metrics/visit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ visitorId }),
        });
        if (!response.ok) {
          await refreshMetrics();
          return;
        }
        const data = (await response.json()) as DailySiteMetrics;
        if (active) setMetrics(data);
      } catch {
        await refreshMetrics();
      }
    };

    void trackVisit();
    const poll = window.setInterval(() => void refreshMetrics(), 30000);

    return () => {
      active = false;
      window.clearInterval(poll);
    };
  }, [currentView, selectedProductId, selectedCategoryId]);

  return (
    <footer className="bg-[#0B1F3A] text-slate-300 text-sm border-t border-[#17365D]">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-3">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-8 mb-4">
          <div className="col-span-2">
            <AppLink view="home" className="flex items-center gap-2.5 mb-3 w-fit" aria-label="Graphics Expert home">
              <span className="font-display font-extrabold text-lg text-white tracking-tight">GRAPHICS EXPERT</span>
            </AppLink>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm mb-2">
              Original CorelDRAW, Illustrator and Photoshop files and custom graphic design.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-300" />
                Original source files
              </span>
              <a href="mailto:graphicsexpert65@gmail.com" className="flex items-center gap-1.5 hover:text-white">
                <Mail className="w-4 h-4 text-sky-300" />
                graphicsexpert65@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-white text-xs font-semibold uppercase tracking-wider mb-2">Design Categories</h2>
            <ul className="space-y-1.5">
              <li>
                <AppLink view="marketplace" className={linkClass}>All Designs</AppLink>
              </li>
              {topCategories.map((c) => (
                <li key={c.id}>
                  <AppLink view="marketplace" categoryId={c.id} className={linkClass}>{c.name}</AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-white text-xs font-semibold uppercase tracking-wider mb-2">Company</h2>
            <ul className="space-y-1.5">
              <li><AppLink view="about" className={linkClass}>About</AppLink></li>
              <li><AppLink view="custom-design" className={linkClass}>Design Services</AppLink></li>
              <li><AppLink view="faq" className={linkClass}>FAQ</AppLink></li>
              <li><AppLink view="licenses" className={linkClass}>Licenses</AppLink></li>
              <li><AppLink view="privacy" className={linkClass}>Privacy Policy</AppLink></li>
              <li><AppLink view="terms" className={linkClass}>Terms of Use</AppLink></li>
              <li><AppLink view="contact" className={linkClass}>Contact</AppLink></li>
            </ul>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto" aria-label="Today's website statistics">
          <div className="flex items-center gap-3 rounded-xl border border-[#24466D] bg-[#102A4A] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B416B] text-sky-200">
              <Download className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Today's Downloads</p>
              <p className="text-xl font-bold tabular-nums text-white" aria-live="polite">
                {metrics ? metrics.downloads.toLocaleString() : '—'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#24466D] bg-[#102A4A] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B416B] text-sky-200">
              <Eye className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Today's Visits</p>
              <p className="text-xl font-bold tabular-nums text-white" aria-live="polite">
                {metrics ? metrics.visits.toLocaleString() : '—'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#24466D] bg-[#102A4A] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B416B] text-sky-200">
              <Eye className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Total Visits</p>
              <p className="text-xl font-bold tabular-nums text-white" aria-live="polite">
                {metrics ? metrics.totalVisits.toLocaleString() : '—'}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[#17365D] flex flex-col md:flex-row items-center justify-center gap-3">
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} Graphics Expert. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
