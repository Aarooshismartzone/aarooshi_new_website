'use client'
import React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google'
import { FiArrowLeft } from 'react-icons/fi'
import BlogTopNav from '@/components/blog/blogtopnav'
import Blogcard from '@/components/blog/blogcard'
import ExtLinks from '@/components/links'
import { CategoryData, PostData, PostType } from '@/components/blog/data'
import '../blog.css'

const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' })

const brandGradient = 'bg-gradient-to-br from-[#22C8F0] via-[#4D8DF7] to-[#8B3FE8]'
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DF7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060A1C]'

export default function BlogCategoryPage() {
    const params = useParams();
    const categorySlug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug || null; // Ensure string

    // Find the category by slug to get its _id
    const category = CategoryData.find(cat => cat.slug === categorySlug);

    // Filter posts based on category ID (newest first, like the main blog list)
    const filteredPosts = category
        ? PostData.filter(post => post.cat_id === category._id).sort((a, b) => b._id.localeCompare(a._id))
        : [];

    return (
        <>
            <title>{category ? `${category.name} | Aarooshi® Blog` : 'Aarooshi® Blog'}</title>

            <div className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>
                <BlogTopNav />

                <main>
                    <CategoryHero name={category?.name} count={filteredPosts.length} />

                    <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8 lg:pb-28" aria-label={category ? `${category.name} posts` : 'Posts'}>
                        {filteredPosts.length > 0 ? (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {filteredPosts.map((p: PostType, i: number) => (
                                    <div className='col-span-1' key={p._id}>
                                        <Blogcard {...p} index={i} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-white/[0.04]">
                                <p className="text-slate-600 dark:text-slate-300">
                                    {category ? 'No posts found for this category.' : 'We could not find that category.'}
                                </p>
                                <Link href="/blog" className={`mt-6 inline-flex rounded-full ${brandGradient} px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4D8DF7]/30 transition hover:-translate-y-0.5 ${focusRing}`}>
                                    Browse all posts
                                </Link>
                            </div>
                        )}
                    </section>
                </main>

                <footer className="border-t border-slate-200 bg-white px-4 py-8 dark:border-white/10 dark:bg-white/[0.02] md:px-8">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
                        <span>© {new Date().getFullYear()} Aarooshi®. All rights reserved.</span>
                        <div className="flex w-40 items-center justify-evenly text-slate-700 dark:text-white">
                            <ExtLinks />
                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}

const CategoryHero: React.FC<{ name?: string; count: number }> = ({ name, count }) => {
    return (
        <section className="relative">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="blgp-drift absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
                <div className="blgp-drift absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#8B3FE8]/20 blur-3xl" style={{ animationDelay: '-6s' }} />
            </div>
            <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 text-center md:px-8 md:pb-16 md:pt-16">
                <Link href="/blog" className={`blgp-rise group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#4D8DF7] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-[#22C8F0] ${focusRing}`}>
                    <FiArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" /> Aarooshi® Blog
                </Link>
                <p className="blgp-rise mt-6 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400" style={{ animationDelay: '.1s' }}>
                    {name ? 'Category' : 'Not found'}
                </p>
                <h1 className="blgp-rise blgp-title mt-3 font-[family-name:var(--font-display)] text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: '.2s' }}>
                    {name ?? 'Category'}
                </h1>
                {name && (
                    <p className="blgp-rise mt-5 text-base text-slate-600 dark:text-slate-400" style={{ animationDelay: '.35s' }}>
                        {count} {count === 1 ? 'post' : 'posts'}
                    </p>
                )}
            </div>
        </section>
    )
}