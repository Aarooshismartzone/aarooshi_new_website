'use client'
import React, { useEffect, useState } from 'react'
import '../blogui.css' // replaces './style.scss'
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMoon, FiSun } from 'react-icons/fi';
import { CategoryType } from '@/app/(blog)/blog/data';
import { CategoryData } from '../data';
import ExtLinks from '@/components/links';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]'

export default function BlogTopNav() {

    const pathname = usePathname();
    const [dark, setDark] = useState<boolean>(false);

    // const [categoryData, setCategoryData] = useState<CategoryType[]>([]);

    // useEffect(() => {
    //     fetchCategoryData().then(res => {
    //         setCategoryData(res);
    //     })
    // }, [])

    /* theme: saved choice first, otherwise the system setting (shared with the rest of the site) */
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

    const chip = (active: boolean) =>
        `shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${focusRing} ${active
            ? 'bg-[#4D8DF7]/10 text-[#2F6FE0] dark:bg-[#22C8F0]/10 dark:text-[#22C8F0]'
            : 'text-slate-600 hover:bg-white hover:text-[#4D8DF7] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-[#22C8F0]'}`;

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#F6F8FF]/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#060A1C]/80">
                {/* Row 1: brand, social links, theme */}
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pb-1 pt-3 md:px-8">
                    <Link href="/" aria-label="Aarooshi® home" className={`rounded-md ${focusRing}`}>
                        <Image src="/images/logo.png" className="h-auto w-32 md:w-44" alt="Aarooshi®" height={600} width={600} priority />
                    </Link>

                    <div className="flex items-center gap-3">
                        <div className="hidden w-40 items-center justify-evenly text-slate-700 dark:text-white sm:flex">
                            <ExtLinks />
                        </div>
                        <button onClick={toggleTheme} aria-label="Toggle light and dark theme"
                            className={`grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-white dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 ${focusRing}`}>
                            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
                        </button>
                    </div>
                </div>

                {/* Row 2: categories – scrolls sideways on small screens, so any number fits */}
                <nav aria-label="Blog categories" className="mx-auto max-w-7xl px-4 pb-3 md:px-8">
                    <ul className="blg-chips -mx-1 flex items-center gap-1 overflow-x-auto px-1">
                        <li>
                            <Link href="/blog" aria-current={pathname === '/blog' ? 'page' : undefined} className={chip(pathname === '/blog')}>
                                All
                            </Link>
                        </li>
                        {CategoryData.map((item: CategoryType, index) => {
                            const href = `/blog/${item.slug}`;
                            const active = pathname === href;
                            return (
                                <li key={index}>
                                    <Link href={href} aria-current={active ? 'page' : undefined} className={chip(active)}>
                                        {item.name}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
            </header>
        </>
    )
}