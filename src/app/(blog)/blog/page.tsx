'use client'
import React from 'react'
import { Plus_Jakarta_Sans, Unbounded } from 'next/font/google'
import BlogTopNav from '@/components/blog/blogtopnav'
import Blogcard from '@/components/blog/blogcard'
import { PostData, PostType } from '@/components/blog/data'
import ExtLinks from '@/components/links'
import './blog.css' // replaces './style.scss' and the styles/style.module.scss import

const display = Unbounded({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' })

export default function Blogpage() {

    /* same ordering as before (newest _id first), without mutating PostData */
    const posts = [...PostData].sort((a, b) => b._id.localeCompare(a._id))

    return (
        <>
            <title>Aarooshi® Blog</title>

            <div className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#F6F8FF] font-[family-name:var(--font-body)] text-slate-700 antialiased dark:bg-[#060A1C] dark:text-slate-300`}>
                <BlogTopNav />

                <main>
                    <Anim />

                    <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8 lg:pb-28" aria-labelledby="trending">
                        <h2 id="trending" className="mb-8 font-[family-name:var(--font-display)] text-xl font-medium uppercase tracking-wide text-slate-900 dark:text-white md:text-2xl">
                            Trending
                        </h2>

                        {posts.length === 0 ? (
                            <p className="py-16 text-center text-slate-500 dark:text-slate-400">New posts are on the way.</p>
                        ) : (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {posts.map((p: PostType, i: number) => {
                                    return (
                                        <div className={i === 0 ? 'sm:col-span-2' : 'col-span-1'} key={p._id}>
                                            <Blogcard
                                                slug={p.slug}
                                                title={p.title}
                                                readable_mins={p.readable_mins}
                                                image={p.image}
                                                _id={p._id}
                                                cat_id={p.cat_id}
                                                cat_name={p.cat_name}
                                                content={p.content}
                                                tags={p.tags}
                                                keywords={p.keywords}
                                                description={p.description}
                                                date={p.date}
                                                featured={i === 0}
                                                index={i}
                                            />
                                        </div>
                                    );
                                })}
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


const Anim: React.FC = () => {
    return (
        <section className="relative">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="blgp-drift absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#22C8F0]/25 blur-3xl dark:bg-[#22C8F0]/15" />
                <div className="blgp-drift absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#8B3FE8]/20 blur-3xl" style={{ animationDelay: '-6s' }} />
            </div>
            <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 text-center md:px-8 md:pb-16 md:pt-20">
                <h1 className="blgp-rise blgp-title font-[family-name:var(--font-display)] text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: '.05s' }}>
                    Aarooshi® Blog
                </h1>
                <p className="blgp-rise mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg" style={{ animationDelay: '.2s' }}>
                    Ideas, guides and updates for taking your business online.
                </p>
            </div>
        </section>
    )
}