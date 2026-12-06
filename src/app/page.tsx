"use client"
import { Spinner } from '@nextui-org/react';
import Image from 'next/image';
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
import React, { useEffect, useState } from 'react'
import type { IconType } from 'react-icons';
import { BsInfoSquareFill } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { FaBlog } from "react-icons/fa";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { GiLetterBomb, GiShoppingCart } from "react-icons/gi";
import { IoReader } from "react-icons/io5";
import { MdOutlineAppShortcut, MdOutlineSecurity, MdOutlineSpeed, MdOutlineSupportAgent, MdOutlineWeb, MdOutlineDevices } from "react-icons/md";
import { RiFileInfoFill } from "react-icons/ri";

/* ------------------------------------------------------------------ */
/*  Fonts                                                              */
/* ------------------------------------------------------------------ */
const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

/* ------------------------------------------------------------------ */
/*  Content config – edit here, the page renders from these           */
/* ------------------------------------------------------------------ */
type Service = { title: string; desc: string; href: string; icon: IconType; wide?: boolean };

const services: Service[] = [
  { title: 'E-commerce website', desc: 'Online stores with smooth catalogues, secure checkout and order management, ready to sell from day one.', href: '/e-commerce-website', icon: GiShoppingCart, wide: true },
  { title: 'LMS/CRM portal', desc: 'Manage learners, customers and workflows from one dashboard.', href: '/lms-crm-portal', icon: CgWebsite },
  { title: 'Informative website', desc: 'A clear, credible home on the web for your business.', href: '/informative-website', icon: BsInfoSquareFill },
  { title: 'Blog / E-magazine', desc: 'Publish stories and issues with a reading experience your audience will enjoy.', href: '/blog-e-magazine', icon: FaBlog },
  { title: 'Any other website', desc: 'Have something different in mind? Tell us and we will build it around your idea.', href: '/other-websites', icon: MdOutlineWeb },
  { title: 'Mobile application', desc: 'Apps for Android and iOS that keep your customers connected, wherever they are.', href: '/mobile-application', icon: MdOutlineAppShortcut, wide: true },
];

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Aarooshi®', href: '#why' },
  { label: 'How we work', href: '#process' },
  { label: 'About', href: '/about-us' },
  { label: 'Blog', href: '/blog' },
];

const reasons: { title: string; desc: string; icon: IconType }[] = [
  { title: 'Built around your business', desc: 'We start with what you sell and who you sell to, then design the site or app to fit.', icon: MdOutlineDevices },
  { title: 'Fast on every screen', desc: 'Responsive layouts and optimised pages that load quickly on phones, tablets and desktops.', icon: MdOutlineSpeed },
  { title: 'Secure and scalable', desc: 'Solid foundations that stay reliable as your traffic and catalogue grow.', icon: MdOutlineSecurity },
  { title: 'Support after launch', desc: 'We stay available for updates, fixes and new features once you are live.', icon: MdOutlineSupportAgent },
];

const steps = [
  { title: 'Discuss', desc: 'We learn about your business, goals and audience.' },
  { title: 'Design', desc: 'You review layouts and the look and feel before we build.' },
  { title: 'Build', desc: 'We develop, test and refine every page and feature.' },
  { title: 'Launch & support', desc: 'We take you live and keep looking after it.' },
];

const companyLinks: { title: string; desc: string; href: string; icon: IconType }[] = [
  { title: 'About Aarooshi®', desc: 'Who we are and what we stand for.', href: '/about-us', icon: RiFileInfoFill },
  { title: 'Aarooshi® Blog', desc: 'Ideas and guides for taking your business online.', href: '/blog', icon: IoReader },
  { title: 'Get in touch', desc: 'Tell us about your project and we will reply.', href: '/get-in-touch', icon: GiLetterBomb },
];

/* shared brand tokens, taken from the logo */
const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]';
const card = 'border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.04]';
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]';

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Home() {

  const [loading, setLoading] = useState<boolean>(false)
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [dark, setDark] = useState<boolean>(false)

  /* theme: respects saved choice, otherwise the system setting */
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

  const loadit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 5000)
  }

  /* only page routes show the loader, #anchors just scroll */
  const onNav = (href: string) => () => {
    setMenuOpen(false);
    if (href.startsWith('/')) loadit();
  };

  return (
    <>
      <style>{`
        @keyframes rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
        @keyframes drift { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(24px, -18px); } }
        .a-rise { opacity: 0; animation: rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .a-float { animation: floaty 6s ease-in-out infinite; }
        .a-sway { animation: sway 9s ease-in-out infinite; }
        .a-drift { animation: drift 14s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .a-rise { opacity: 1; animation: none; }
          .a-float, .a-sway, .a-drift { animation: none; }
        }
      `}</style>

      <div className={`${display.variable} ${body.variable} relative min-h-screen overflow-x-hidden bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>

        {/* ---------------------------- Loader ---------------------------- */}
        {loading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm dark:bg-[#060A1C]/80">
            <Spinner label="Loading..." color="secondary" labelColor="secondary" />
          </div>
        )}

        {/* ---------------------------- Header ---------------------------- */}
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#F6F8FF]/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#060A1C]/75">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
            <a href="/" aria-label="Aarooshi® home" className={`rounded-md ${focusRing}`}>
              <Image src="/images/logo.png" className="h-auto w-36 md:w-44" alt="Aarooshi®" height={600} width={600} priority />
            </a>

            <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
              {navLinks.map(l => (
                <a key={l.label} href={l.href} onClick={onNav(l.href)}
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
              <a href="/get-in-touch" onClick={loadit}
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
            <nav className="border-t border-slate-200 bg-[#F6F8FF] px-4 pb-5 pt-2 dark:border-white/10 dark:bg-[#060A1C] md:hidden" aria-label="Mobile">
              {navLinks.map(l => (
                <a key={l.label} href={l.href} onClick={onNav(l.href)}
                  className="block border-b border-slate-200/70 py-3 text-base font-medium text-slate-700 dark:border-white/10 dark:text-slate-200">
                  {l.label}
                </a>
              ))}
              <a href="/get-in-touch" onClick={onNav('/get-in-touch')}
                className={`mt-4 block rounded-full ${brandGradient} px-5 py-3 text-center text-sm font-semibold text-white`}>
                Get in touch
              </a>
            </nav>
          )}
        </header>

        <main>
          {/* ----------------------------- Hero ----------------------------- */}
          <section className="relative">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="a-drift absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
              <div className="a-drift absolute -right-20 top-40 h-96 w-96 rounded-full bg-[#8B3FE8]/20 blur-3xl dark:bg-[#8B3FE8]/20" style={{ animationDelay: '-6s' }} />
            </div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-20">
              <div>
                <p className="a-rise inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300" style={{ animationDelay: '.05s' }}>
                  <span className={`h-2 w-2 rounded-full ${brandGradient}`} />
                  Your business does matter
                </p>
                <h1 className="a-rise mt-6 font-[family-name:var(--font-display)] text-[2rem] font-medium leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem]" style={{ animationDelay: '.15s' }}>
                  Take your business online. We are there for you.
                </h1>
                <p className="a-rise mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg" style={{ animationDelay: '.3s' }}>
                  Aarooshi® designs and builds websites, portals and mobile apps that help growing businesses reach customers and run smoothly.
                </p>
                <div className="a-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.45s' }}>
                  <a href="#services"
                    className={`inline-flex items-center gap-2 rounded-full ${brandGradient} px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4D8DF7]/30 transition hover:-translate-y-0.5 hover:shadow-[#8B3FE8]/40 ${focusRing}`}>
                    Explore our services
                  </a>
                  <a href="/get-in-touch" onClick={loadit}
                    className={`inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-[#4D8DF7] hover:text-[#4D8DF7] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#22C8F0] dark:hover:text-[#22C8F0] ${focusRing}`}>
                    Get in touch
                  </a>
                </div>
              </div>

              {/* Hero visual: a screen wrapped by the logo's orbit ring */}
              <div className="a-rise relative mx-auto aspect-square w-full max-w-[440px] sm:max-w-[480px]" style={{ animationDelay: '.35s' }} aria-hidden>
                <div className="absolute inset-[13%] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-[#4D8DF7]/20 dark:border-white/10 dark:bg-[#0D1330]">
                  <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-3 dark:border-white/10">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22C8F0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4D8DF7]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8B3FE8]" />
                    <span className="ml-3 h-2.5 flex-1 rounded-full bg-slate-100 dark:bg-white/10" />
                  </div>
                  <div className="space-y-3 p-4">
                    <div className={`h-24 rounded-xl ${brandGradient} opacity-90 sm:h-28`} />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-14 rounded-lg bg-[#22C8F0]/20 sm:h-16" />
                      <div className="h-14 rounded-lg bg-[#4D8DF7]/20 sm:h-16" />
                      <div className="h-14 rounded-lg bg-[#8B3FE8]/20 sm:h-16" />
                    </div>
                    <div className="h-2.5 w-4/5 rounded-full bg-slate-100 dark:bg-white/10" />
                    <div className="h-2.5 w-3/5 rounded-full bg-slate-100 dark:bg-white/10" />
                  </div>
                </div>

                <svg className="a-sway absolute inset-0 z-10 h-full w-full" viewBox="0 0 400 400" fill="none">
                  <defs>
                    <linearGradient id="orbit" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#22C8F0" />
                      <stop offset=".5" stopColor="#4D8DF7" />
                      <stop offset="1" stopColor="#8B3FE8" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="200" cy="200" rx="192" ry="84" transform="rotate(-30 200 200)" stroke="url(#orbit)" strokeWidth="5" strokeLinecap="round" />
                </svg>

                <div className="a-float absolute left-0 top-[18%] z-20 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xl dark:border-white/10 dark:bg-[#121A3D] dark:text-white">
                  <GiShoppingCart className="text-[#4D8DF7]" size={18} /> E-commerce
                </div>
                <div className="a-float absolute right-0 top-[44%] z-20 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xl dark:border-white/10 dark:bg-[#121A3D] dark:text-white" style={{ animationDelay: '-2s' }}>
                  <MdOutlineAppShortcut className="text-[#8B3FE8]" size={18} /> Mobile app
                </div>
                <div className="a-float absolute bottom-[8%] left-[10%] z-20 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xl dark:border-white/10 dark:bg-[#121A3D] dark:text-white" style={{ animationDelay: '-4s' }}>
                  <CgWebsite className="text-[#22C8F0]" size={18} /> LMS / CRM
                </div>
              </div>
            </div>
          </section>

          {/* --------------------------- Services --------------------------- */}
          <section id="services" className="scroll-mt-20 px-4 py-20 md:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-2xl">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-tight text-slate-900 dark:text-white md:text-4xl">What we build for you</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Choose a service to see what is included, or tell us about something different.
                </p>
              </div>

              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {services.map(s => {
                  const Icon = s.icon;
                  return (
                    <a key={s.href} href={s.href} onClick={loadit}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4D8DF7]/60 hover:shadow-xl hover:shadow-[#4D8DF7]/10 md:p-7 ${card} ${s.wide ? 'lg:col-span-2' : ''} ${focusRing}`}>
                      <div aria-hidden className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${brandGradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`} />
                      <div className="relative">
                        <span className={`grid h-12 w-12 place-items-center rounded-2xl ${brandGradient} text-white shadow-lg shadow-[#4D8DF7]/25 transition-transform duration-300 group-hover:scale-110`}>
                          <Icon size={24} />
                        </span>
                        <h3 className="mt-6 font-[family-name:var(--font-display)] text-base font-medium leading-snug text-slate-900 dark:text-white md:text-lg">{s.title}</h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
                      </div>
                      <span className="relative mt-8 inline-flex items-center gap-1 text-sm font-semibold text-[#4D8DF7] dark:text-[#22C8F0]">
                        Learn more
                        <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
          </section>

          {/* ----------------------------- Why ------------------------------ */}
          <section id="why" className="scroll-mt-20 border-y border-slate-200 bg-white px-4 py-20 dark:border-white/10 dark:bg-white/[0.02] md:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-tight text-slate-900 dark:text-white md:text-4xl">Why businesses choose Aarooshi®</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Whether you are starting out or growing, we treat your project as if it were our own.
                </p>
              </div>
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {reasons.map(r => {
                  const Icon = r.icon;
                  return (
                    <div key={r.title} className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#4D8DF7]/10 text-[#4D8DF7] dark:bg-[#22C8F0]/10 dark:text-[#22C8F0]">
                        <Icon size={22} />
                      </span>
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">{r.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{r.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* ---------------------------- Process --------------------------- */}
          <section id="process" className="scroll-mt-20 px-4 py-20 md:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-tight text-slate-900 dark:text-white md:text-4xl">How we work</h2>
              <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((st, i) => (
                  <li key={st.title} className="relative">
                    <div className="flex items-center gap-4">
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${brandGradient} text-sm font-bold text-white`}>{i + 1}</span>
                      {i < steps.length - 1 && <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-[#4D8DF7]/60 to-transparent lg:block" />}
                    </div>
                    <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">{st.title}</h3>
                    <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">{st.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------------------------- Company --------------------------- */}
          <section className="px-4 pb-20 md:px-8 lg:pb-24">
            <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
              {companyLinks.map(c => {
                const Icon = c.icon;
                return (
                  <a key={c.href} href={c.href} onClick={loadit}
                    className={`group flex items-center gap-4 rounded-2xl p-5 transition duration-300 hover:border-[#4D8DF7]/60 hover:shadow-lg hover:shadow-[#4D8DF7]/10 ${card} ${focusRing}`}>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#8B3FE8]/10 text-[#8B3FE8] dark:bg-[#8B3FE8]/20 dark:text-[#B98CFF]">
                      <Icon size={22} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-slate-900 dark:text-white">{c.title}</span>
                      <span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-400">{c.desc}</span>
                    </span>
                    <FiArrowUpRight className="shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4D8DF7]" size={20} />
                  </a>
                )
              })}
            </div>
          </section>

          {/* ------------------------------ CTA ----------------------------- */}
          <section className="px-4 pb-20 md:px-8 lg:pb-24">
            <div className={`relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] ${brandGradient} px-6 py-14 text-center md:px-12 md:py-20`}>
              <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#22C8F0]/30 blur-3xl" />
              <h2 className="relative font-[family-name:var(--font-display)] text-2xl font-medium leading-tight text-white md:text-4xl">
                Your business does matter.
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                Tell us what you want to build and we will help you take it online.
              </p>
              <a href="/get-in-touch" onClick={loadit}
                className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#3B4FD8] shadow-xl transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4D8DF7]">
                Start your project
              </a>
            </div>
          </section>
        </main>

        {/* ---------------------------- Footer ---------------------------- */}
        <footer className="border-t border-slate-200 bg-white px-4 py-12 dark:border-white/10 dark:bg-white/[0.02] md:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:justify-between">
            <div className="max-w-xs">
              <Image src="/images/logo.png" className="h-auto w-44" alt="Aarooshi®" height={600} width={600} />
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Websites, portals and mobile apps for businesses that want to grow online.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:gap-16">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Services</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {services.map(s => (
                    <li key={s.href}>
                      <a href={s.href} onClick={loadit} className="text-slate-600 transition-colors hover:text-[#4D8DF7] dark:text-slate-400 dark:hover:text-[#22C8F0]">{s.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Company</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {companyLinks.map(c => (
                    <li key={c.href}>
                      <a href={c.href} onClick={loadit} className="text-slate-600 transition-colors hover:text-[#4D8DF7] dark:text-slate-400 dark:hover:text-[#22C8F0]">{c.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-10 max-w-7xl border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500">
            © {new Date().getFullYear()} Aarooshi®. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
}