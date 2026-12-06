"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
import { FiArrowRight, FiCheckCircle, FiChevronRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import './service.css';
import { Service } from '../info';

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */
const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

/* where the `image` filenames from ../info live – change if yours differ */
const IMAGE_BASE = '/images/banners/';

/* Google Apps Script Web App URL (set NEXT_PUBLIC_GOOGLE_SCRIPT_URL in your environment) */
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGJmhBrjcIHdbbiTK5lZdoE5vhf1pzlbvpLQVhPKCuBi4meyASlmjZXLaxvTY4POhOHQ/exec';
const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about-us' },
    { label: 'Blog', href: '/blog' },
    { label: 'Get in touch', href: '/get-in-touch' },
];

/* form fields are rendered from this list */
const fields: { name: 'name' | 'email' | 'phone'; label: string; type: string; placeholder: string; autoComplete: string }[] = [
    { name: 'name', label: 'Your name', type: 'text', placeholder: 'Full name', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Phone number', autoComplete: 'tel' },
];

const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]';
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]';

type ServiceItem = (typeof Service)[number];

interface PageProps {
    params: { service: string };
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
const Page: React.FC<PageProps> = ({ params }) => {
    const s: ServiceItem | undefined = Service.find(u => u.slug === params.service);

    const [dark, setDark] = useState<boolean>(false);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [sending, setSending] = useState<boolean>(false);
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [submitError, setSubmitError] = useState<string>('');
    const [consent, setConsent] = useState<boolean>(false);

    /* theme: saved choice first, otherwise system setting (same logic as the home page) */
    useEffect(() => {
        const saved = localStorage.getItem('theme');
        const isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDark(isDark);
        document.documentElement.classList.toggle('dark', isDark);
    }, []);

    /* a different service should start with a fresh form */
    useEffect(() => {
        setSubmitted(false);
        setConsent(false);
        setForm({ name: '', email: '', phone: '', message: '' });
    }, [params.service]);

    const toggleTheme = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle('dark', next);
        localStorage.setItem('theme', next ? 'dark' : 'light');
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitError('');

        if (!consent) {
            setSubmitError('Please tick the consent box to send your enquiry.');
            return;
        }

        if (!GOOGLE_SCRIPT_URL) {
            setSubmitError('The enquiry form is not configured yet. Please try again later.');
            return;
        }

        setSending(true);

        try {
            const data = new URLSearchParams({
                name: form.name.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                message: form.message.trim(),
                service: s?.title ?? '',
                serviceSlug: s?.slug ?? '',
            });

            /*
             * Apps Script web apps commonly require no-cors from a static site.
             * The browser cannot read the response in this mode, so a resolved
             * fetch means the request was dispatched, not that the Sheet write
             * was independently confirmed.
             */
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: data,
            });

            setSubmitted(true);
            setConsent(false);
            setForm({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            console.error('Enquiry submission failed:', error);
            setSubmitError('We could not send your enquiry. Please check your connection and try again.');
        } finally {
            setSending(false);
        }
    };

    return (
        <>
            {s && <title>{s.title}</title>}

            {/* overflow-x-clip (not -hidden): -hidden turns this wrapper into a scroll container and stops the sticky header and sidebar from sticking */}
            <div className={`${display.variable} ${body.variable} relative min-h-screen overflow-x-clip bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>

                {/* ---------------------------- Header ---------------------------- */}
                <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#F6F8FF]/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#060A1C]/75">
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
                            <button onClick={() => setMenuOpen(o => !o)} aria-label="Open menu" aria-expanded={menuOpen}
                                className={`grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 dark:border-white/10 dark:text-white md:hidden ${focusRing}`}>
                                {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                            </button>
                        </div>
                    </div>

                    {menuOpen && (
                        <nav className="border-t border-slate-200 bg-[#F6F8FF] px-4 pb-4 pt-1 dark:border-white/10 dark:bg-[#060A1C] md:hidden" aria-label="Mobile">
                            {navLinks.map(l => (
                                <a key={l.label} href={l.href}
                                    className="block border-b border-slate-200/70 py-3 text-base font-medium text-slate-700 last:border-0 dark:border-white/10 dark:text-slate-200">
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                    )}
                </header>

                {/* --------------------------- Not found -------------------------- */}
                {!s && (
                    <main className="mx-auto max-w-xl px-4 py-24 text-center md:py-32">
                        <h1 className="font-[family-name:var(--font-display)] text-2xl font-medium text-slate-900 dark:text-white">Service not found</h1>
                        <p className="mt-4 text-slate-600 dark:text-slate-400">We could not find that service. Pick one from our home page.</p>
                        <a href="/" className={`mt-8 inline-flex rounded-full ${brandGradient} px-7 py-3 text-sm font-semibold text-white ${focusRing}`}>Back to home</a>
                    </main>
                )}

                {s && (
                    <main>
                        {/* ------------------------- Title band ------------------------- */}
                        <section className="relative border-b border-slate-200 dark:border-white/10">
                            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                                <div className="svc-drift absolute -left-20 -top-16 h-64 w-64 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
                                <div className="svc-drift absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#8B3FE8]/20 blur-3xl" style={{ animationDelay: '-6s' }} />
                            </div>
                            <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">
                                <nav aria-label="Breadcrumb" className="svc-rise flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                                    <a href="/" className="transition-colors hover:text-[#4D8DF7]">Home</a>
                                    <FiChevronRight size={14} className="shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-200">{s.title}</span>
                                </nav>
                                <h1 className="svc-rise mt-4 break-words font-[family-name:var(--font-display)] text-[1.75rem] font-medium leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-5xl" style={{ animationDelay: '.1s' }}>
                                    {s.title}
                                </h1>
                            </div>
                        </section>

                        {/* ---------------------------- Body ---------------------------- */}
                        {/* grid-cols-1 gives the single column a minmax(0,1fr) track; without it the nowrap chips below stretch the whole page wider than the phone screen */}
                        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:gap-8 md:px-8 md:py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">

                            {/* Service list: chips on mobile, sticky sidebar on desktop (built from ../info) */}
                            <aside className="min-w-0">
                                <p className="mb-3 hidden text-sm font-semibold text-slate-900 dark:text-white lg:block">All services</p>
                                <nav aria-label="Services"
                                    className="svc-chips -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:-mx-8 md:px-8 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
                                    {Service.map(item => {
                                        const active = item.slug === s.slug;
                                        return (
                                            <Link key={item.slug} href={`/${item.slug}`} aria-current={active ? 'page' : undefined}
                                                className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition-colors lg:rounded-xl lg:border-0 lg:pl-5 ${focusRing} ${active
                                                    ? 'border-transparent bg-[#4D8DF7]/10 text-[#2F6FE0] dark:bg-[#22C8F0]/10 dark:text-[#22C8F0]'
                                                    : 'border-slate-200 bg-white text-slate-600 hover:text-[#4D8DF7] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-[#22C8F0] lg:bg-transparent lg:hover:bg-white lg:dark:bg-transparent lg:dark:hover:bg-white/5'}`}>
                                                {active && <span aria-hidden className={`absolute left-0 top-1/2 hidden h-5 w-1 -translate-y-1/2 rounded-full ${brandGradient} lg:block`} />}
                                                {item.title}
                                            </Link>
                                        )
                                    })}
                                </nav>
                            </aside>

                            <article className="min-w-0">
                                {/* Image + intro: stacked on phones, side by side from tablet up */}
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-8">
                                    <div className="svc-rise relative mx-auto w-full max-w-sm md:max-w-none" style={{ animationDelay: '.15s' }}>
                                        <div aria-hidden className={`absolute -inset-2 -z-10 rounded-[2rem] ${brandGradient} opacity-20 blur-2xl md:-inset-3`} />
                                        <div className="svc-float relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.04] md:aspect-[4/3] md:rounded-3xl">
                                            <Image src={`${IMAGE_BASE}${s.image}`} alt={s.title} fill sizes="(min-width: 1024px) 300px, (min-width: 768px) 40vw, 384px" className="object-contain p-4 md:p-6" />
                                        </div>
                                    </div>
                                    <div className="svc-rise" style={{ animationDelay: '.25s' }}>
                                        <p className="text-base leading-[1.8] text-slate-700 dark:text-slate-300 md:text-[1.05rem] md:leading-[1.85]">{s.para1}</p>
                                    </div>
                                </div>

                                <p className="mt-6 max-w-3xl text-base leading-[1.8] text-slate-700 dark:text-slate-300 md:mt-8 md:text-[1.05rem] md:leading-[1.85]">{s.para2}</p>

                                {/* Form */}
                                <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-[#4D8DF7]/5 dark:border-white/10 dark:bg-white/[0.04] sm:p-6 md:mt-10 md:p-8" aria-labelledby="enquiry-title">
                                    {submitted ? (
                                        <div className="svc-pop flex flex-col items-center py-6 text-center md:py-8" role="status" aria-live="polite">
                                            <span className={`grid h-14 w-14 place-items-center rounded-full ${brandGradient} text-white`}>
                                                <FiCheckCircle size={28} />
                                            </span>
                                            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-700 dark:text-slate-200">{s.formresponse}</p>
                                        </div>
                                    ) : (
                                        <>
                                            <h2 id="enquiry-title" className="break-words font-[family-name:var(--font-display)] text-base font-medium leading-snug text-slate-900 dark:text-white sm:text-lg md:text-xl">
                                                Enquire about {s.title}
                                            </h2>
                                            <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:mt-6">
                                                {fields.map(f => (
                                                    <div key={f.name} className={f.name === 'name' ? 'sm:col-span-2' : ''}>
                                                        <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">{f.label}</label>
                                                        <input id={f.name} name={f.name} type={f.type} required placeholder={f.placeholder} autoComplete={f.autoComplete}
                                                            value={form[f.name]} onChange={e => setForm(v => ({ ...v, [f.name]: e.target.value }))}
                                                            className="svc-field" />
                                                    </div>
                                                ))}
                                                <div className="sm:col-span-2">
                                                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">Message (optional)</label>
                                                    <textarea id="message" name="message" rows={4} placeholder="Tell us a little about what you need"
                                                        value={form.message} onChange={e => setForm(v => ({ ...v, message: e.target.value }))}
                                                        className="svc-field resize-y" />
                                                </div>
                                                <div className="sm:col-span-2">
                                                    <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                                                        <input id="consent" name="consent" type="checkbox" required checked={consent}
                                                            onChange={e => { setConsent(e.target.checked); if (e.target.checked) setSubmitError(''); }}
                                                            className={`mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#4D8DF7] ${focusRing}`} />
                                                        <span>
                                                            I agree that Aarooshi® may use my name, email address, phone number and message only to respond to my enquiry about {s.title}. I have read the{' '}
                                                            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-medium text-[#2F6FE0] underline underline-offset-4 hover:text-[#8B3FE8] dark:text-[#22C8F0] dark:hover:text-white">Privacy Policy</a>
                                                            {' '}and understand that I can withdraw my consent at any time by emailing contact@aarooshi.com.
                                                        </span>
                                                    </label>
                                                </div>
                                                {submitError && (
                                                    <p className="sm:col-span-2 text-sm text-red-600 dark:text-red-400" role="alert">
                                                        {submitError}
                                                    </p>
                                                )}
                                                <div className="sm:col-span-2">
                                                    <button type="submit" disabled={sending}
                                                        className={`group inline-flex w-full items-center justify-center gap-2 rounded-full ${brandGradient} px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4D8DF7]/30 transition hover:-translate-y-0.5 hover:shadow-[#8B3FE8]/40 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto ${focusRing}`}>
                                                        {sending ? 'Sending...' : 'Send enquiry'}
                                                        {!sending && <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />}
                                                    </button>
                                                </div>
                                            </form>
                                        </>
                                    )}
                                </section>
                            </article>
                        </div>
                    </main>
                )}

                {/* ---------------------------- Footer ---------------------------- */}
                <footer className="border-t border-slate-200 px-4 py-8 text-center text-xs text-slate-500 dark:border-white/10 md:px-8">
                    © {new Date().getFullYear()} Aarooshi®. All rights reserved.
                </footer>
            </div>
        </>
    );
};

export default Page;