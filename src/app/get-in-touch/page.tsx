"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google'
import type { IconType } from 'react-icons'
import { FaSquareWhatsapp } from 'react-icons/fa6'
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { LuPhoneCall } from 'react-icons/lu'
import { MdEmail, MdLocationPin } from 'react-icons/md'
import './contact.css'

/* ------------------------------------------------------------------ */
/*  Fonts + brand tokens (same as the other pages)                     */
/* ------------------------------------------------------------------ */
const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' })

const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]'
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]'

/* ------------------------------------------------------------------ */
/*  Content config – links are exactly the ones from the old page      */
/* ------------------------------------------------------------------ */
type Channel = { title: string; detail: string; note: string; action: string; href: string; icon: IconType; external?: boolean }

const channels: Channel[] = [
    { title: 'Call us', detail: '+91 86976 18476', note: 'Talk to our team directly.', action: 'Call now', href: 'tel:+918697618476', icon: LuPhoneCall },
    { title: 'Email us', detail: 'contact@aarooshi.com', note: 'Share the details of your project.', action: 'Write to us', href: 'mailto:contact@aarooshi.com', icon: MdEmail },
    { title: 'Visit us', detail: 'Our address', note: 'Find us on Google Maps.', action: 'Open map', href: 'https://maps.app.goo.gl/eG2F2nzzbQAQcwEi7', icon: MdLocationPin, external: true },
    { title: 'WhatsApp us', detail: '+91 86976 18476', note: 'Send a message for a quick chat.', action: 'Start chat', href: 'https://wa.me/+918697618476', icon: FaSquareWhatsapp, external: true },
]

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/about-us' },
    { label: 'Blog', href: '/blog' },
]

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function GetInTouch() {
    const [dark, setDark] = useState<boolean>(false)
    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    /* theme: saved choice first, otherwise the system setting */
    useEffect(() => {
        const saved = localStorage.getItem('theme')
        const isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
        setDark(isDark)
        document.documentElement.classList.toggle('dark', isDark)
    }, [])

    const toggleTheme = () => {
        const next = !dark
        setDark(next)
        document.documentElement.classList.toggle('dark', next)
        localStorage.setItem('theme', next ? 'dark' : 'light')
    }

    /* feeds the cursor-following light in contact.css */
    const track = (e: React.MouseEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }

    return (
        <>
            <title>Get in touch</title>

            <div className={`${display.variable} ${body.variable} relative min-h-screen overflow-x-hidden bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>

                {/* ---------------------------- Header ---------------------------- */}
                <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#F6F8FF]/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#060A1C]/75">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
                        <a href="/" aria-label="Aarooshi® home" className={`rounded-md ${focusRing}`}>
                            <Image src="/images/logo.png" className="h-auto w-36 md:w-44" alt="Aarooshi®" height={600} width={600} priority />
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
                                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
                                    className="block border-b border-slate-200/70 py-3 text-base font-medium text-slate-700 last:border-0 dark:border-white/10 dark:text-slate-200">
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                    )}
                </header>

                <main>
                    {/* ----------------------------- Hero ----------------------------- */}
                    <section className="relative">
                        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                            <div className="git-drift absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
                            <div className="git-drift absolute -right-24 top-32 h-96 w-96 rounded-full bg-[#8B3FE8]/20 blur-3xl" style={{ animationDelay: '-6s' }} />
                            {/* the logo's orbit ring, very faint, behind the cards */}
                            <svg className="git-sway absolute -right-40 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 opacity-30 dark:opacity-40 lg:block" viewBox="0 0 400 400" fill="none">
                                <defs>
                                    <linearGradient id="git-orbit" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#22C8F0" />
                                        <stop offset=".5" stopColor="#4D8DF7" />
                                        <stop offset="1" stopColor="#8B3FE8" />
                                    </linearGradient>
                                </defs>
                                <ellipse cx="200" cy="200" rx="192" ry="84" transform="rotate(-30 200 200)" stroke="url(#git-orbit)" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </div>

                        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-28 lg:pt-24">
                            <div>
                                <h1 className="git-rise font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.1] tracking-tight text-slate-900 dark:text-white md:text-5xl lg:text-6xl" style={{ animationDelay: '.05s' }}>
                                    Get in touch
                                </h1>
                                <p className="git-rise mt-6 max-w-md text-base leading-[1.8] text-slate-600 dark:text-slate-400 md:text-lg" style={{ animationDelay: '.2s' }}>
                                    Believe it or not, we love hearing from you. Tell us about your idea and we will help you take it online.
                                </p>
                                <p className="git-rise mt-4 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-500" style={{ animationDelay: '.3s' }}>
                                    Choose whichever way suits you best.
                                </p>
                            </div>

                            <ul className="grid gap-4 sm:grid-cols-2">
                                {channels.map((c, i) => {
                                    const Icon = c.icon
                                    return (
                                        <li key={c.title} className="git-rise" style={{ animationDelay: `${0.25 + i * 0.1}s` }}>
                                            <a href={c.href} onMouseMove={track}
                                                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                className={`git-card group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4D8DF7]/60 hover:shadow-xl hover:shadow-[#4D8DF7]/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#22C8F0]/50 ${focusRing}`}>
                                                <div>
                                                    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${brandGradient} text-white shadow-lg shadow-[#4D8DF7]/25 transition-transform duration-300 group-hover:scale-110`}>
                                                        <Icon size={24} />
                                                    </span>
                                                    <h2 className="mt-6 font-[family-name:var(--font-display)] text-base font-medium text-slate-900 dark:text-white">{c.title}</h2>
                                                    <p className="mt-2 break-words text-sm font-semibold text-slate-800 dark:text-slate-200">{c.detail}</p>
                                                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.note}</p>
                                                </div>
                                                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#4D8DF7] dark:text-[#22C8F0]">
                                                    {c.action}
                                                    <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                                </span>
                                            </a>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    </section>

                    {/* ---------------------------- Closing --------------------------- */}
                    <section className="px-4 pb-20 md:px-8 lg:pb-28">
                        <div className={`relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] ${brandGradient} px-6 py-14 text-center md:px-12 md:py-20`}>
                            <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
                            <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#22C8F0]/30 blur-3xl" />
                            <p className="relative mx-auto max-w-2xl font-[family-name:var(--font-display)] text-xl font-medium leading-snug text-white md:text-3xl md:leading-snug">
                                Don&apos;t get lost amidst the crowd.<br />
                                Make your business shout out loud.
                            </p>
                            <a href="/#services"
                                className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#3B4FD8] shadow-xl transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4D8DF7]">
                                Explore our services
                            </a>
                        </div>
                    </section>
                </main>

                {/* ---------------------------- Footer ---------------------------- */}
                <footer className="border-t border-slate-200 px-4 py-8 text-center text-xs text-slate-500 dark:border-white/10 md:px-8">
                    © {new Date().getFullYear()} Aarooshi®. All rights reserved.
                </footer>
            </div>
        </>
    )
}
