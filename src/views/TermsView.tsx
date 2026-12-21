import React from 'react';
import { AppLink } from '../components/AppLink';

export const TermsView: React.FC = () => (
  <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
    <header className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-[#17365D]">Website terms</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] font-display tracking-tight">Terms of Use</h1>
      <p className="text-sm text-slate-500">The basic terms for browsing Graphics Expert, downloading designs and requesting custom work.</p>
    </header>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Using this website</h2>
      <p>Use the website lawfully and do not attempt to disrupt its operation, bypass access controls, probe private storage, upload malicious files or interfere with other visitors. We may restrict access where needed to protect the website, its owner or visitors.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Design files and intellectual property</h2>
      <p>Design previews, templates, source files, text and other original materials published by Graphics Expert are protected by applicable intellectual-property laws. Downloading a file does not transfer ownership or copyright. Your permitted use depends on the license tier shown on the relevant design page.</p>
      <p>Read the <AppLink view="licenses" className="font-semibold text-[#17365D] underline">License Information</AppLink> page before using a design. Do not resell or redistribute source files, share them as standalone downloads, or claim authorship of the original template. Product-specific restrictions also apply.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Downloads, prices and orders</h2>
      <p>Each design page describes the available formats and included files. Free downloads are provided where a design is marked free. Paid designs may be listed for enquiry, but online checkout is not currently available; contact us for payment instructions and delivery arrangements. A paid license is not granted until the agreed payment has been confirmed.</p>
      <p>Prices, file availability and product descriptions may be corrected or updated. If a file is unavailable or materially different from its description, contact us so we can review the issue.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Custom design requests and user materials</h2>
      <p>You must have permission to provide any logo, photograph, text or reference file included in a project brief. You remain responsible for the rights to materials you submit. By sending them, you allow Graphics Expert to review and use them only as needed to assess and complete your requested work.</p>
      <p>Project scope, price, delivery time, revisions and final deliverables should be agreed with us before work begins. Sending a brief is a request for a quotation, not an automatic order or guarantee of acceptance.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Availability and contact</h2>
      <p>We aim to keep the website and downloads available, but do not guarantee uninterrupted or error-free service. We may update, suspend or remove pages or files when necessary.</p>
      <p>Questions about these terms can be sent to <a className="font-semibold text-[#17365D] underline" href="mailto:graphicsexpert65@gmail.com">graphicsexpert65@gmail.com</a>.</p>
    </section>
  </div>
);
