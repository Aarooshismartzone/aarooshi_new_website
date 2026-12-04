'use client'
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
import type { IconType } from 'react-icons';
import { FiArrowUpRight, FiAward, FiCheckCircle, FiMenu, FiMoon, FiSun, FiUsers, FiX, FiZap } from 'react-icons/fi';
import './about.css'

/* ------------------------------------------------------------------ */
/*  Fonts + brand tokens (same as the other pages)                     */
/* ------------------------------------------------------------------ */
const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' })

const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]'
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]'
const card = 'border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.04]'

/* ------------------------------------------------------------------ */
/*  Content config – wording is the original, only split into blocks   */
/* ------------------------------------------------------------------ */
const content = {
    welcome: 'Welcome to Aarooshi®, where innovation meets excellence.',
    intro: [
        'Aimed to bring a digital transformation in businesses, Aarooshi® is a team of passionate tech-lovers. We understand the fact that there are different types of businesses, and thus aim to create the best website suited for a particular type of business.',
        'When a person or a team decides to open a business- be it a startup or some regular business, they take a huge risk just to fulfill a dream. They invest a good amount of money and time for this purpose. At Aarooshi®, we understand the importance of a client\u2019s dream and the fact that their business does matter.',
    ],
    quote: 'Their business matters to us, to the customers, and to the society and economy as a whole.',
    afterQuote: [
        'So, we take extra care while weaving their websites and mobile applications.',
        'We have collaborated with an SEO team that takes care of the marketing part.',
    ],
    mission: 'At Aarooshi®, our mission is to empower businesses of all sizes to thrive in the digital age. We believe that every company deserves a strong online presence and cutting-edge technology to succeed in today\u2019s competitive market. Our goal is to provide top-notch website and app development services tailored to our clients\u2019 unique needs, helping them achieve their objectives and exceed their expectations.',
    team: 'The journey had begun from a single soul. Today, Aarooshi® has a huge team that includes website developers, mobile app developers, content writers, graphics designers and many more. Each and every team member is specialized in their respective fields, but work with just one goal- to bring out the best.',
}

const teamRoles = ['Website developers', 'Mobile app developers', 'Content writers', 'Graphics designers']

const distinctions: { title: string; desc: string; icon: IconType }[] = [
    { title: 'Expertise', desc: 'Our team consists of skilled professionals who are experts in their respective fields, and help in delivering exceptional results.', icon: FiAward },
    { title: 'Innovation', desc: 'We stay ahead of the curve by constantly exploring new technologies and trends in the digital landscape.', icon: FiZap },
    { title: 'Collaboration', desc: 'We believe in the power of collaboration and work closely with our clients to understand their goals, challenges, and vision.', icon: FiUsers },
    { title: 'Quality', desc: 'Quality is at the heart of everything we do- from framing the initial concept to delivering the final product to our clients.', icon: FiCheckCircle },
]

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/about-us' },
    { label: 'Blog', href: '/blog' },
]

/* ------------------------------------------------------------------ */
/*  Reveal: fades a block in once, when it scrolls into view           */
/* ------------------------------------------------------------------ */
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const [seen, setSeen] = useState<boolean>(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setSeen(true)
                io.disconnect()
            }
        }, { threshold: 0.15 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <div ref={ref} className={`abt-reveal ${seen ? 'abt-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    )
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function About() {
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

    const bodyText = 'text-base leading-[1.85] text-slate-700 dark:text-slate-300 md:text-[1.05rem]'
    const sectionTitle = 'font-[family-name:var(--font-display)] text-2xl font-medium leading-tight text-slate-900 dark:text-white md:text-4xl'

    return (
        <>
            <title>About Us</title>

            <div className={`${display.variable} ${body.variable} relative min-h-screen overflow-x-hidden bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>

                {/* ---------------------------- Header ---------------------------- */}
                <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#F6F8FF]/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#060A1C]/75">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
                        <a href="/" aria-label="Aarooshi® home" className={`rounded-md ${focusRing}`}>
                            <Image src="/images/logo.png" className="h-auto w-36 md:w-44" alt="Aarooshi®" height={600} width={600} priority />
                        </a>

                        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
                            {navLinks.map(l => (
                                <a key={l.label} href={l.href} aria-current={l.href === '/about-us' ? 'page' : undefined}
                                    className={`rounded text-sm font-medium transition-colors hover:text-[#4D8DF7] dark:hover:text-[#22C8F0] ${focusRing} ${l.href === '/about-us' ? 'text-[#2F6FE0] dark:text-[#22C8F0]' : 'text-slate-600 dark:text-slate-300'}`}>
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
                    <section className="relative">
                        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                            <div className="abt-drift absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
                            <div className="abt-drift absolute -right-24 top-32 h-96 w-96 rounded-full bg-[#8B3FE8]/20 blur-3xl" style={{ animationDelay: '-6s' }} />
                        </div>

                        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-24">
                            <div>
                                <h1 className="abt-rise font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.1] tracking-tight text-slate-900 dark:text-white md:text-5xl lg:text-6xl" style={{ animationDelay: '.05s' }}>
                                    About Us
                                </h1>
                                <p className="abt-rise mt-6 max-w-xl text-lg font-medium leading-relaxed text-[#2F6FE0] dark:text-[#22C8F0] md:text-xl" style={{ animationDelay: '.2s' }}>
                                    {content.welcome}
                                </p>
                                <p className={`abt-rise mt-6 max-w-2xl ${bodyText}`} style={{ animationDelay: '.35s' }}>
                                    {content.intro[0]}
                                </p>
                            </div>

                            {/* Brand panel: the logo's orbit ring around the tagline */}
                            <div className="abt-rise relative mx-auto hidden aspect-square w-full max-w-[380px] lg:block" style={{ animationDelay: '.3s' }} aria-hidden>
                                <div className={`absolute inset-[16%] grid place-items-center rounded-3xl ${brandGradient} p-6 text-center shadow-2xl shadow-[#4D8DF7]/30`}>
                                    <p className="font-[family-name:var(--font-display)] text-lg font-medium leading-snug text-white">Your business does matter</p>
                                </div>
                                <svg className="abt-sway absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none">
                                    <defs>
                                        <linearGradient id="abt-orbit" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#22C8F0" />
                                            <stop offset=".5" stopColor="#4D8DF7" />
                                            <stop offset="1" stopColor="#8B3FE8" />
                                        </linearGradient>
                                    </defs>
                                    <ellipse cx="200" cy="200" rx="192" ry="84" transform="rotate(-30 200 200)" stroke="url(#abt-orbit)" strokeWidth="5" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>
                    </section>

                    {/* ----------------------------- Story ---------------------------- */}
                    <section className="border-y border-slate-200 bg-white px-4 py-16 dark:border-white/10 dark:bg-white/[0.02] md:px-8 lg:py-24">
                        <div className="mx-auto max-w-3xl">
                            <Reveal>
                                <p className={bodyText}>{content.intro[1]}</p>
                            </Reveal>
                            <Reveal className="my-10">
                                <blockquote className="border-l-4 border-[#4D8DF7] pl-6 font-[family-name:var(--font-display)] text-xl font-medium leading-snug text-slate-900 dark:border-[#22C8F0] dark:text-white md:text-2xl md:leading-snug">
                                    {content.quote}
                                </blockquote>
                            </Reveal>
                            {content.afterQuote.map((p, i) => (
                                <Reveal key={p} delay={i * 100} className={i > 0 ? 'mt-5' : ''}>
                                    <p className={bodyText}>{p}</p>
                                </Reveal>
                            ))}
                        </div>
                    </section>

                    {/* ---------------------------- Mission --------------------------- */}
                    <section className="px-4 py-16 md:px-8 lg:py-24">
                        <div className="mx-auto max-w-7xl">
                            <Reveal>
                                <h2 className={sectionTitle}>Our Mission</h2>
                            </Reveal>
                            <Reveal delay={100} className="mt-8">
                                <div className="abt-frame rounded-3xl p-7 shadow-xl shadow-[#4D8DF7]/10 md:p-12">
                                    <p className="max-w-4xl text-lg leading-[1.8] text-slate-800 dark:text-slate-200 md:text-xl md:leading-[1.8]">{content.mission}</p>
                                </div>
                            </Reveal>
                        </div>
                    </section>

                    {/* ------------------------- What sets us apart ------------------- */}
                    <section className="px-4 pb-16 md:px-8 lg:pb-24">
                        <div className="mx-auto max-w-7xl">
                            <Reveal>
                                <h2 className={sectionTitle}>What sets us apart</h2>
                            </Reveal>
                            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {distinctions.map((d, i) => {
                                    const Icon = d.icon
                                    return (
                                        <Reveal key={d.title} delay={i * 90} className="h-full">
                                            <div className={`group h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4D8DF7]/60 hover:shadow-xl hover:shadow-[#4D8DF7]/10 md:p-7 ${card}`}>
                                                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${brandGradient} text-white shadow-lg shadow-[#4D8DF7]/25 transition-transform duration-300 group-hover:scale-110`}>
                                                    <Icon size={22} />
                                                </span>
                                                <h3 className="mt-6 font-[family-name:var(--font-display)] text-base font-medium text-slate-900 dark:text-white md:text-lg">{d.title}</h3>
                                                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{d.desc}</p>
                                            </div>
                                        </Reveal>
                                    )
                                })}
                            </div>
                        </div>
                    </section>

                    {/* ------------------------------ Team ---------------------------- */}
                    <section className="px-4 pb-20 md:px-8 lg:pb-28">
                        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                            <Reveal>
                                <h2 className={sectionTitle}>Our Team</h2>
                                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Team specialisations">
                                    {teamRoles.map(r => (
                                        <li key={r} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{r}</li>
                                    ))}
                                </ul>
                            </Reveal>
                            <Reveal delay={100}>
                                <p className={bodyText}>{content.team}</p>
                            </Reveal>
                        </div>
                    </section>
                </main>

                {/* ---------------------------- Footer ---------------------------- */}
                <footer className="border-t border-slate-200 bg-white px-4 py-8 dark:border-white/10 dark:bg-white/[0.02] md:px-8">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
                        <span>© {new Date().getFullYear()} Aarooshi®. All rights reserved.</span>
                        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 rounded text-sm font-semibold text-[#2F6FE0] transition-colors hover:text-[#8B3FE8] dark:text-[#22C8F0] dark:hover:text-white ${focusRing}`}>
                            Privacy Policy <FiArrowUpRight />
                        </a>
                    </div>
                </footer>
            </div>
        </>
    )
}