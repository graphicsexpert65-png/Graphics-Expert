import React from 'react';
import { ShieldCheck, Check, X } from 'lucide-react';

export const LicenseView: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#17365D]">
          Licensing Agreements
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight mt-1">
          Simple, Transparent Digital Licenses
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review rights and permitted usage for our digital design templates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        {/* Personal License */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">Personal Use</h3>
            <p className="text-slate-500 mt-1">For individual non-commercial events, birthday cards, and personal home projects.</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-emerald-700">
              <Check className="w-4 h-4 shrink-0" />
              <span>Personal social media posts</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-700">
              <Check className="w-4 h-4 shrink-0" />
              <span>Personal birthday/wedding prints</span>
            </div>
            <div className="flex items-center gap-2 text-rose-600">
              <X className="w-4 h-4 shrink-0" />
              <span>No business promotion</span>
            </div>
            <div className="flex items-center gap-2 text-rose-600">
              <X className="w-4 h-4 shrink-0" />
              <span>No paid client deliverables</span>
            </div>
          </div>
        </div>

        {/* Commercial License */}
        <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-4 shadow-lg">
          <div>
            <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1">Standard Market Tier</span>
            <h3 className="text-base font-bold font-display">Commercial Use</h3>
            <p className="text-slate-300 mt-1">For your business marketing or for a single commercial client project.</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-800 text-slate-200">
            <div className="flex items-center gap-2 text-emerald-400">
              <Check className="w-4 h-4 shrink-0" />
              <span>Unlimited business promotional prints</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <Check className="w-4 h-4 shrink-0" />
              <span>One end-client commercial design</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <Check className="w-4 h-4 shrink-0" />
              <span>Paid social advertising campaigns</span>
            </div>
            <div className="flex items-center gap-2 text-rose-400">
              <X className="w-4 h-4 shrink-0" />
              <span>No direct template resale or redistribution</span>
            </div>
          </div>
        </div>

        {/* Extended Commercial License */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">Extended Commercial</h3>
            <p className="text-slate-500 mt-1">For retail merchandise, physical product packaging sold at scale, and unlimited clients.</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-emerald-700">
              <Check className="w-4 h-4 shrink-0" />
              <span>Unlimited commercial client projects</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-700">
              <Check className="w-4 h-4 shrink-0" />
              <span>Items for sale (t-shirts, mugs, packaging)</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-700">
              <Check className="w-4 h-4 shrink-0" />
              <span>National billboard and TV campaigns</span>
            </div>
            <div className="flex items-center gap-2 text-rose-600">
              <X className="w-4 h-4 shrink-0" />
              <span>Cannot claim original vector authorship</span>
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 text-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-display">Rules that apply to every license</h2>
          <p className="text-slate-600 mt-2 leading-relaxed">
            A license gives permission to use a design; it does not transfer ownership of the original artwork or source files.
            The license is non-exclusive and applies to the specific design and license tier shown on its product page.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 p-4 space-y-2">
            <h3 className="font-semibold text-slate-900">You may</h3>
            <ul className="list-disc pl-5 text-slate-600 space-y-1">
              <li>Edit the design and include it in a finished personal or commercial project allowed by your tier.</li>
              <li>Provide the finished output to your client when that use is permitted by your tier.</li>
              <li>Keep a working copy for your own permitted project.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 space-y-2">
            <h3 className="font-semibold text-slate-900">You may not</h3>
            <ul className="list-disc pl-5 text-slate-600 space-y-1">
              <li>Resell, share, gift, sublicense or redistribute the source files or templates as standalone files.</li>
              <li>Upload the files to stock sites, template stores, file-sharing groups or public libraries.</li>
              <li>Claim authorship of the original template or register the unmodified design as an exclusive trademark.</li>
              <li>Use the files in a way that is unlawful or infringes another person's rights.</li>
            </ul>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Before using a design</h3>
          <p className="text-slate-600 mt-1 leading-relaxed">
            Check the product page for the exact license tier, included files and any design-specific restrictions.
            Third-party fonts, logos, photographs or other separately licensed elements, if included, remain subject to their
            own terms. A license for one design does not automatically cover another design.
          </p>
        </div>
        <p className="text-xs text-slate-500 border-t border-slate-100 pt-4">
          For permission beyond the listed terms or questions about a specific design, contact
          {' '}<a className="font-semibold text-[#17365D] underline" href="mailto:graphicsexpert65@gmail.com">graphicsexpert65@gmail.com</a>.
          These website terms are a general license summary; the product-specific terms shown at the time of purchase also apply.
        </p>
      </section>
    </div>
  );
};
