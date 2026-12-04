import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { PostType } from '@/components/blog/data';
import '../blogui.css'

/* `featured` makes the card larger (used for the newest post); `index` staggers the entrance */
type BlogcardProps = PostType & { featured?: boolean; index?: number };

/* shows "12 Mar 2026" when the date can be read, otherwise whatever the data holds */
function formatDate(value: unknown): string {
    if (!value) return '';
    const d = new Date(value as string);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export default function Blogcard(post: BlogcardProps) {
    const date = formatDate(post.date);

    return (
        <Link href={'/post/' + post.slug}
            className="blg-rise group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#4D8DF7]/60 hover:shadow-xl hover:shadow-[#4D8DF7]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#22C8F0]/50"
            style={{ '--i': Math.min(post.index ?? 0, 8) } as React.CSSProperties}>

            <div className={`relative overflow-hidden bg-slate-100 dark:bg-white/5 ${post.featured ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[16/10]'}`}>
                <Image
                    alt={post.title}
                    src={"/images/blog/" + post.image}
                    fill
                    sizes={post.featured ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                {post.cat_name && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur dark:bg-[#060A1C]/80 dark:text-white">
                        {post.cat_name}
                    </span>
                )}
            </div>

            <div className={`flex flex-1 flex-col ${post.featured ? 'p-6 md:p-8' : 'p-5 md:p-6'}`}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {post.readable_mins}-minute read{date && <span className="font-medium normal-case tracking-normal"> · {date}</span>}
                </p>
                <h3 className={`mt-3 font-[family-name:var(--font-display)] font-medium leading-snug text-slate-900 dark:text-white ${post.featured ? 'text-xl md:text-2xl' : 'text-base md:text-lg'}`}>
                    {post.title}
                </h3>
                {post.description && (
                    <p className={`mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${post.featured ? 'blg-clamp-3' : 'blg-clamp-2'}`}>
                        {post.description}
                    </p>
                )}
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[#2F6FE0] dark:text-[#22C8F0]">
                    Read article
                    <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
            </div>
        </Link>
    )
}