'use client'
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import BlogTopNav from '@/components/blog/blogtopnav';
import Blogcard from '@/components/blog/blogcard';
import { CategoryData, PostData, PostType } from '@/components/blog/data';
import './post.css';

const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]';
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]';

/* "12 Mar 2026" when the date can be read, otherwise whatever the data holds */
function formatDate(value: unknown): string {
    if (!value) return '';
    const d = new Date(value as string);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/* tags can be a comma separated string or an array */
function toTagList(tags: unknown): string[] {
    if (Array.isArray(tags)) return tags.map(t => String(t).trim()).filter(Boolean);
    if (typeof tags === 'string') return tags.split(',').map(t => t.trim()).filter(Boolean);
    return [];
}

export default function Page({ params }: { params: { slug: string } }) {

    const post = PostData.filter(u => u.slug === params.slug)
    const p: PostType | undefined = post[0]

    const articleRef = useRef<HTMLElement>(null)
    const barRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (post.length > 0) {
            document.title = post[0].title; // Dynamically update the title
        }
    }, [post[0]?.title]);

    /* reading progress bar */
    useEffect(() => {
        let raf = 0;
        const update = () => {
            const el = articleRef.current;
            const bar = barRef.current;
            if (!el || !bar) return;
            const r = el.getBoundingClientRect();
            const total = r.height - window.innerHeight;
            const done = Math.min(Math.max(-r.top / (total > 0 ? total : 1), 0), 1);
            bar.style.transform = `scaleX(${done})`;
        };
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [params.slug]);

    /* "Keep reading": same category first, then newest */
    const related = p
        ? [...PostData]
            .filter(r => r._id !== p._id)
            .sort((a, b) => (Number(b.cat_id === p.cat_id) - Number(a.cat_id === p.cat_id)) || b._id.localeCompare(a._id))
            .slice(0, 3)
        : [];

    const category = p ? CategoryData.find(c => c.name === p.cat_name) : undefined;
    const tagList = p ? toTagList(p.tags) : [];

    return (
        <div className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>
            <div ref={barRef} className="pst-progress" aria-hidden />
            <BlogTopNav />

            {/* Not found */}
            {!p && (
                <main className="mx-auto max-w-xl px-4 py-32 text-center">
                    <h1 className="font-[family-name:var(--font-display)] text-2xl font-medium text-slate-900 dark:text-white">Post not found</h1>
                    <p className="mt-4 text-slate-600 dark:text-slate-400">We could not find that article. Try the blog list.</p>
                    <Link href="/blog" className={`mt-8 inline-flex rounded-full ${brandGradient} px-7 py-3 text-sm font-semibold text-white ${focusRing}`}>Back to blog list</Link>
                </main>
            )}

            {p && (
                <main>
                    <meta name='description' content={p.description} />
                    <meta name='keywords' content={p.keywords} />

                    <article ref={articleRef} className="mx-auto max-w-3xl px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
                        {/* Title block */}
                        <header>
                            <div className="pst-rise flex flex-wrap items-center gap-3">
                                {p.cat_name && (category
                                    ? <Link href={`/blog/${category.slug}`} className={`rounded-full bg-[#4D8DF7]/10 px-3 py-1 text-xs font-semibold text-[#2F6FE0] transition-colors hover:bg-[#4D8DF7]/20 dark:bg-[#22C8F0]/10 dark:text-[#22C8F0] ${focusRing}`}>{p.cat_name}</Link>
                                    : <span className="rounded-full bg-[#4D8DF7]/10 px-3 py-1 text-xs font-semibold text-[#2F6FE0] dark:bg-[#22C8F0]/10 dark:text-[#22C8F0]">{p.cat_name}</span>)}
                                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                    {p.readable_mins}-minute read
                                </span>
                            </div>
                            <h1 className="pst-rise mt-5 font-[family-name:var(--font-display)] text-3xl font-medium leading-[1.2] tracking-tight text-slate-900 dark:text-white md:text-4xl lg:text-[2.6rem]" style={{ animationDelay: '.1s' }}>
                                {p.title}
                            </h1>
                            {p.date && (
                                <p className="pst-rise mt-4 text-sm font-medium text-slate-500 dark:text-slate-400" style={{ animationDelay: '.2s' }}>
                                    {formatDate(p.date)}
                                </p>
                            )}
                        </header>

                        {/* Cover image */}
                        <div className="pst-rise relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl shadow-[#4D8DF7]/10 dark:border-white/10 dark:bg-white/5" style={{ animationDelay: '.3s' }}>
                            <Image src={'/images/blog/' + p.image} alt={p.title} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
                        </div>

                        {/* Body */}
                        <div className="mt-10 md:mt-12">
                            <div className="pst-content" dangerouslySetInnerHTML={{ __html: p.content }} />
                        </div>

                        {/* Tags */}
                        {tagList.length > 0 && (
                            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-6 dark:border-white/10">
                                <span className="mr-1 text-sm font-semibold text-slate-900 dark:text-white">Tags</span>
                                {tagList.map(t => (
                                    <span key={t} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">{t}</span>
                                ))}
                            </div>
                        )}

                        {/* Links */}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <Link href='/blog' className={`group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#4D8DF7] hover:text-[#4D8DF7] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#22C8F0] dark:hover:text-[#22C8F0] ${focusRing}`}>
                                <FiArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" /> Back to blog list
                            </Link>
                            <Link href='/' className={`group inline-flex items-center justify-center gap-1 rounded-full ${brandGradient} px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4D8DF7]/30 transition hover:-translate-y-0.5 hover:shadow-[#8B3FE8]/40 ${focusRing}`}>
                                Check main site <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                        </div>
                    </article>

                    {/* Keep reading */}
                    {related.length > 0 && (
                        <section className="border-t border-slate-200 bg-white px-4 py-16 dark:border-white/10 dark:bg-white/[0.02] md:px-8 lg:py-20" aria-labelledby="keep-reading">
                            <div className="mx-auto max-w-7xl">
                                <h2 id="keep-reading" className="font-[family-name:var(--font-display)] text-xl font-medium text-slate-900 dark:text-white md:text-2xl">Keep reading</h2>
                                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {related.map((r, i) => (
                                        <Blogcard key={r._id} {...r} index={i} />
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                </main>
            )}

            <footer className="border-t border-slate-200 px-4 py-8 text-center text-xs text-slate-500 dark:border-white/10 md:px-8">
                © {new Date().getFullYear()} Aarooshi®. All rights reserved.
            </footer>
        </div>
    )
}