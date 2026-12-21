import React from 'react';

export const PrivacyView: React.FC = () => (
  <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
    <header className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-[#17365D]">Privacy</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] font-display tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-slate-500">How Graphics Expert handles information when you browse the website or contact us.</p>
    </header>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Information you provide</h2>
      <p>When you send a contact message or custom design brief, we collect the details you submit, which may include your name, email address, phone number, project description, budget, deadline and reference files. We use this information to respond to your enquiry and manage the requested work.</p>
      <p>Messages and project requests are stored in the website's private database. Reference files submitted with a brief are kept in private file storage and are available to the site owner for handling that request.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Website usage information</h2>
      <p>The site uses a random visitor identifier stored in your browser's local storage to count unique visits per day and prevent repeat page views from inflating the public counter. Daily visit and download totals are stored by the website. This counter is not a full analytics profile and is not used to identify you by name.</p>
      <p>The owner-only administration area stores an authentication token in the administrator's browser so the owner can remain signed in. This is not a public visitor account system.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Files, downloads and third parties</h2>
      <p>Original design files are kept in private storage and are delivered through controlled download links. Public preview images may be displayed on design pages. Do not submit confidential or sensitive information in a project brief or reference file unless it is necessary for the enquiry.</p>
      <p>The website is hosted using Cloudflare services. Website pages may load fonts from Google Fonts. These providers may process technical information such as IP address and browser request data when your browser connects to their services; their own privacy policies apply.</p>
      <p>Graphics Expert does not currently process online payments through the website. If third-party advertising is introduced, advertising providers may use cookies or similar technologies as described in their own policies, and this policy will be updated to reflect the services in use.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">How we use and protect information</h2>
      <p>We use submitted information to answer enquiries, prepare quotations, deliver requested design work, maintain site security and operate basic site counters. We do not sell personal information. Access to enquiry records and private files is restricted to the site owner and the service providers needed to operate the website.</p>
      <p>No internet transmission or storage system can be guaranteed completely secure. We take reasonable steps to protect information but cannot promise absolute security.</p>
    </section>
    <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="text-lg font-bold text-[#0B1F3A]">Your choices and contact</h2>
      <p>You can disable local storage in your browser, although some site features such as visit counting may not work as intended. To ask about, correct or request deletion of information you submitted, email us from the address below. We may need to retain limited records where required for security, legal or legitimate business purposes.</p>
      <p><a className="font-semibold text-[#17365D] underline" href="mailto:graphicsexpert65@gmail.com">graphicsexpert65@gmail.com</a></p>
    </section>
    <p className="text-xs text-slate-500 border-t border-slate-200 pt-4">This policy may be updated as website features and service providers change. Please review this page periodically.</p>
  </div>
);
