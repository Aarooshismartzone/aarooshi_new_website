"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
import { FiChevronDown, FiMenu, FiMoon, FiShield, FiSun, FiX } from 'react-icons/fi';
import './privacy.css';

/* ------------------------------------------------------------------ */
/*  Fonts + brand tokens (same as the other pages)                     */
/* ------------------------------------------------------------------ */
const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]';
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/about-us' },
  { label: 'Blog', href: '/blog' },
];

/* ------------------------------------------------------------------ */
/*  Small helpers used inside the policy text                          */
/* ------------------------------------------------------------------ */
const A = ({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) => (
  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="font-medium text-[#2F6FE0] underline underline-offset-4 transition-colors hover:text-[#8B3FE8] dark:text-[#22C8F0] dark:hover:text-white">
    {children}
  </a>
);
const Email = () => <A href="mailto:contact@aarooshi.com">contact@aarooshi.com</A>;
const Site = () => <A href="https://www.aarooshi.com" external>https://www.aarooshi.com</A>;

/* ------------------------------------------------------------------ */
/*  Policy content – edit here, the page renders from these            */
/* ------------------------------------------------------------------ */
const effectiveDate = 'October 27, 2024';
const lastUpdated = 'December 6, 2026';

type Block =
  | { t: 'p'; c: React.ReactNode }
  | { t: 'h3'; c: string }
  | { t: 'ul'; items: React.ReactNode[] };

type PolicySection = { id: string; title: string; blocks: Block[] };

const intro: React.ReactNode = (
  <>
    Welcome to Aarooshi®! This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, <Site />, or use our services in connection with mobile app and website development. We process personal data in line with the Digital Personal Data Protection Act, 2023 and the rules made under it (the “DPDP Act”). In this policy, “Aarooshi®”, “we” and “us” mean the Data Fiduciary that decides why and how your personal data is processed, and “you” means the person the data relates to (the Data Principal). Please read this privacy policy carefully to understand our practices regarding your personal data.
  </>
);

const policy: PolicySection[] = [
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    blocks: [
      { t: 'h3', c: '1.1 Personal Information' },
      { t: 'p', c: 'When you interact with Aarooshi®, we may collect personally identifiable information, including but not limited to your name, email address, phone number, and company details. We collect only what is needed for the purpose we tell you about at the time.' },
      { t: 'h3', c: '1.2 Usage Data' },
      { t: 'p', c: 'We may also collect information that your browser sends whenever you visit our website or use our services. This information may include details such as your device’s IP address, browser type, and version, the pages of our website you visit, time and date of your visit, and other diagnostic data.' },
    ],
  },
  {
    id: 'how-we-use-your-information',
    title: 'How We Use Your Information',
    blocks: [
      { t: 'p', c: 'We use the information we collect for the specific purposes we tell you about when we collect it, including to:' },
      {
        t: 'ul', items: [
          'Provide, operate, and maintain our website and services',
          'Respond to your enquiries and requests, including those you send through our forms',
          'Improve and personalize your experience on our site',
          'Process transactions and manage your account',
          'Communicate with you about updates, offers, and other information, where you have agreed to receive them',
          'Analyze usage patterns to improve our services',
        ]
      },
      { t: 'p', c: 'We do not use your personal data for a purpose you have not been told about, unless you give fresh consent or the law allows it.' },
    ],
  },
  {
    id: 'your-consent',
    title: 'Your Consent',
    blocks: [
      { t: 'p', c: 'We explain what we collect and why, in plain language, at or before the point of collection. Where we rely on your consent, it is:' },
      {
        t: 'ul', items: [
          <><b>Free</b>: we do not make it a condition for something unrelated to the data we need.</>,
          <><b>Specific</b>: it is tied to a stated purpose, never bundled with other terms or pre-ticked.</>,
          <><b>Informed</b>: you see what we collect and why before you agree.</>,
          <><b>Unambiguous</b>: it is given by a clear action, such as ticking a box or submitting a form after reading the notice.</>,
        ]
      },
      { t: 'p', c: <>You can withdraw your consent at any time, and withdrawing is as easy as giving it: just email us at <Email />. Once you withdraw, we stop processing your data and delete it unless the law requires us to keep it. Withdrawal does not affect processing done before you withdrew, and we may no longer be able to continue an enquiry or service that needs the data.</> },
    ],
  },
  {
    id: 'forms',
    title: 'Information You Submit Through Our Forms',
    blocks: [
      { t: 'p', c: 'Details you submit through any form on our website, such as your name, email address, phone number and message, are used only to respond to your enquiry and to provide the service you asked about.' },
      {
        t: 'ul', items: [
          'We do not sell, rent, trade or share your form details with any third party.',
          'We do not use them for advertising or marketing by others.',
          'We contact you about anything other than your enquiry only if you have separately agreed.',
          'They are seen only by Aarooshi® team members who need them to respond to you.',
        ]
      },
      { t: 'p', c: 'To store and handle your enquiry we use secure tools such as cloud storage and email services. These providers act only on our behalf and under our instructions, and they are not permitted to use your details for their own purposes.' },
    ],
  },
  {
    id: 'sharing-of-information',
    title: 'Sharing of Information',
    blocks: [
      { t: 'p', c: 'We never sell your personal data. Apart from the form details described above, which are not shared with any third party, we may share other information with third parties under certain circumstances, including:' },
      {
        t: 'ul', items: [
          'With service providers who assist in operating our business and website, and who may process data only on our instructions',
          'For legal compliance, in response to legal requests or as required by law',
          'In connection with any business transfers, mergers, or acquisitions',
        ]
      },
    ],
  },
  {
    id: 'retention-and-deletion',
    title: 'Data Retention and Deletion',
    blocks: [
      { t: 'p', c: 'We keep personal data only for as long as it is needed for the purpose it was collected for. Once that purpose has been served, or you withdraw your consent, we delete the data, unless the law requires us to keep it for longer. You can also ask us to delete your data at any time (see “Your Data Protection Rights”).' },
    ],
  },
  {
    id: 'security',
    title: 'Security of Your Information',
    blocks: [
      { t: 'p', c: 'We use administrative, technical, and physical security measures to protect your personal information. However, please be aware that no electronic transmission over the Internet or storage technology is 100% secure, and we cannot guarantee absolute security.' },
      { t: 'p', c: 'If a personal data breach affects you, we will inform you and the Data Protection Board of India as required by law.' },
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Data Protection Rights',
    blocks: [
      { t: 'p', c: 'Under the DPDP Act you have the right to:' },
      {
        t: 'ul', items: [
          'Access a summary of the personal data we process about you and how we process it',
          'Correct, complete or update your personal data',
          'Erase your personal data once it is no longer needed for the purpose it was collected for',
          'Withdraw your consent at any time',
          'Have your grievances addressed by us',
          'Nominate another person to exercise your rights if you die or become unable to do so',
        ]
      },
      { t: 'p', c: 'If you are located outside India, other laws may give you additional rights, such as the right to object to our processing of your data or to data portability, and we will honour them where they apply.' },
      { t: 'p', c: <>To exercise any of these rights, please contact us at <Email />. We will respond within the time prescribed by law.</> },
    ],
  },
  {
    id: 'children',
    title: 'Children’s Data',
    blocks: [
      { t: 'p', c: 'Our website and services are meant for adults. If a form collects personal data of anyone under 18, we process it only with the verifiable consent of a parent or lawful guardian, and we do not track or monitor the behaviour of children or target advertising at them. If you believe a child has given us data without such consent, please contact us and we will delete it.' },
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    blocks: [
      { t: 'p', c: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites and encourage you to read their privacy policies.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    blocks: [
      { t: 'p', c: 'We may update our Privacy Policy from time to time. Changes will be posted on this page, and we will notify you of any significant changes by placing a prominent notice on our website. Where the law requires it, we will ask for your consent again.' },
    ],
  },
  {
    id: 'contact',
    title: 'Grievances and Contact Us',
    blocks: [
      { t: 'p', c: 'If you have any questions about this Privacy Policy, want to exercise your rights, or wish to raise a grievance, please contact us at:' },
      {
        t: 'ul', items: [
          <>Email: <Email /></>,
          <>Website: <Site /></>,
        ]
      },
      { t: 'p', c: 'If we are unable to resolve your grievance, you may make a complaint to the Data Protection Board of India as provided under the DPDP Act.' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function PrivacyPolicy() {
  const [dark, setDark] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [activeId, setActiveId] = useState<string>(policy[0].id);

  /* theme: saved choice first, otherwise the system setting */
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  /* highlights the section that is currently being read */
  useEffect(() => {
    const els = policy.map(s => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id); });
    }, { rootMargin: '-15% 0px -75% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const tocLink = (id: string, active: boolean) =>
    `block rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${focusRing} ${active
      ? 'bg-[#4D8DF7]/10 font-semibold text-[#2F6FE0] dark:bg-[#22C8F0]/10 dark:text-[#22C8F0]'
      : 'text-slate-600 hover:text-[#4D8DF7] dark:text-slate-400 dark:hover:text-[#22C8F0]'}`;

  return (
    <>
      <title>Privacy Policy</title>

      {/* overflow-x-clip (not -hidden) so the sticky header and table of contents keep sticking */}
      <div className={`${display.variable} ${body.variable} relative min-h-screen overflow-x-clip bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>

        {/* ---------------------------- Header ---------------------------- */}
        <header className="prv-noprint sticky top-0 z-50 border-b border-slate-200/70 bg-[#F6F8FF]/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#060A1C]/75">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
            <a href="/" aria-label="Aarooshi® home" className={`rounded-md ${focusRing}`}>
              <Image src="/images/logo.png" className="h-auto w-32 sm:w-36 md:w-44" alt="Aarooshi®" height={600} width={600} priority />
            </a>

            <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
              {navLinks.map(l => (
                <a key={l.label} href={l.href}
                  className={`rounded text-sm font-medium text-slate-600 transition-colors hover:text-[#4D8DF7] dark:text-slate-300 dark:hover:text-[#22C8F0] ${focusRing}`}>
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} aria-label="Toggle light and dark theme"
                className={`grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-white dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 ${focusRing}`}>
                {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>
              <a href="/get-in-touch"
                className={`hidden rounded-full ${brandGradient} px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#4D8DF7]/30 transition hover:-translate-y-0.5 hover:shadow-[#8B3FE8]/40 md:inline-block ${focusRing}`}>
                Get in touch
              </a>
              <button onClick={() => setMenuOpen(o => !o)} aria-label="Open menu" aria-expanded={menuOpen}
                className={`grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 dark:border-white/10 dark:text-white md:hidden ${focusRing}`}>
                {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="border-t border-slate-200 bg-[#F6F8FF] px-4 pb-5 pt-1 dark:border-white/10 dark:bg-[#060A1C] md:hidden" aria-label="Mobile">
              {navLinks.map(l => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
                  className="block border-b border-slate-200/70 py-3 text-base font-medium text-slate-700 dark:border-white/10 dark:text-slate-200">
                  {l.label}
                </a>
              ))}
              <a href="/get-in-touch" className={`mt-4 block rounded-full ${brandGradient} px-5 py-3 text-center text-sm font-semibold text-white`}>
                Get in touch
              </a>
            </nav>
          )}
        </header>

        <main>
          {/* ----------------------------- Hero ----------------------------- */}
          <section className="relative border-b border-slate-200 dark:border-white/10">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="prv-drift absolute -left-20 -top-16 h-64 w-64 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
              <div className="prv-drift absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#8B3FE8]/20 blur-3xl" style={{ animationDelay: '-6s' }} />
            </div>
            <div className="relative mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
              <h1 className="prv-rise break-words font-[family-name:var(--font-display)] text-[1.9rem] font-medium leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
                Privacy Policy
              </h1>
              <p className="prv-rise mt-4 text-sm font-medium text-slate-500 dark:text-slate-400 md:text-base" style={{ animationDelay: '.12s' }}>
                Effective Date: {effectiveDate} <span aria-hidden className="mx-2">·</span> Last updated: {lastUpdated}
              </p>
            </div>
          </section>

          {/* ---------------------------- Body ---------------------------- */}
          {/* grid-cols-1 keeps the phone layout from being stretched by long words or links */}
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:px-8 md:py-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">

            {/* Table of contents: dropdown on phones, sticky list on desktop */}
            <aside className="prv-noprint min-w-0">
              <details className="prv-details rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.04] lg:hidden">
                <summary className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-semibold text-slate-900 dark:text-white ${focusRing}`}>
                  On this page
                  <FiChevronDown className="prv-chevron" />
                </summary>
                <ol className="border-t border-slate-200 p-2 dark:border-white/10">
                  {policy.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className={tocLink(s.id, activeId === s.id)}>{i + 1}. {s.title}</a>
                    </li>
                  ))}
                </ol>
              </details>

              <nav aria-label="On this page" className="sticky top-24 hidden lg:block">
                <p className="mb-3 px-3 text-sm font-semibold text-slate-900 dark:text-white">On this page</p>
                <ol className="space-y-0.5">
                  {policy.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} aria-current={activeId === s.id ? 'true' : undefined} className={tocLink(s.id, activeId === s.id)}>{i + 1}. {s.title}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="prv-doc min-w-0 max-w-3xl">
              <p className="text-base leading-[1.85] text-slate-700 dark:text-slate-300 md:text-[1.05rem]">{intro}</p>

              {/* Forms promise, up front */}
              <div className="mt-8 flex gap-4 rounded-3xl border border-[#4D8DF7]/30 bg-[#4D8DF7]/[0.06] p-5 dark:border-[#22C8F0]/25 dark:bg-[#22C8F0]/[0.06] md:p-6">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${brandGradient} text-white`}>
                  <FiShield size={20} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Your form details stay with us</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Information you submit through the forms on our website is used only by Aarooshi® to respond to your enquiry. We do not sell it, rent it, or share it with any third party. See “Information You Submit Through Our Forms” below.
                  </p>
                </div>
              </div>

              <div className="mt-12 space-y-12 md:space-y-14">
                {policy.map((s, i) => (
                  <section key={s.id} id={s.id} className="scroll-mt-24" aria-labelledby={`${s.id}-title`}>
                    <div className="flex items-start gap-3 md:gap-4">
                      <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${brandGradient} text-xs font-bold text-white md:h-9 md:w-9 md:text-sm`}>{i + 1}</span>
                      <h2 id={`${s.id}-title`} className="font-[family-name:var(--font-display)] text-lg font-medium leading-snug text-slate-900 dark:text-white md:text-2xl md:leading-snug">
                        {s.title}
                      </h2>
                    </div>

                    <div className="mt-5 space-y-4 text-base leading-[1.85] md:pl-[3.25rem] md:text-[1.02rem]">
                      {s.blocks.map((b, bi) => {
                        if (b.t === 'h3') return <h3 key={bi} className="pt-2 font-semibold text-slate-900 dark:text-white">{b.c}</h3>;
                        if (b.t === 'ul') return (
                          <ul key={bi} className="list-disc space-y-2 pl-5 marker:text-[#4D8DF7]">
                            {b.items.map((it, ii) => <li key={ii} className="pl-1">{it}</li>)}
                          </ul>
                        );
                        return <p key={bi}>{b.c}</p>;
                      })}
                    </div>
                  </section>
                ))}
              </div>

              <p className="mt-14 border-t border-slate-200 pt-8 font-medium text-slate-900 dark:border-white/10 dark:text-white">
                Thank you for choosing Aarooshi® for your website and mobile app development needs!
              </p>
            </div>
          </div>
        </main>

        {/* ---------------------------- Footer ---------------------------- */}
        <footer className="prv-noprint border-t border-slate-200 px-4 py-8 text-center text-xs text-slate-500 dark:border-white/10 md:px-8">
          © {new Date().getFullYear()} Aarooshi®. All rights reserved.
        </footer>
      </div>
    </>
  );
}