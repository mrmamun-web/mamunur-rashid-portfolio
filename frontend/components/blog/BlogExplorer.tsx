"use client";

import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Search,
  Tag,
  User,
  BookOpen,
} from "lucide-react";
import type { Blog } from "@/lib/types";

type BlogExplorerProps = {
  posts: Blog[];
  activeSlug?: string;
  view?: "listing" | "article";
};

function formatDate(iso?: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

function tagList(tags?: string) {
  return (tags || "").split(",").map((t) => t.trim()).filter(Boolean);
}

function ArticleMeta({ post }: { post: Blog }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-black/60">
      <span className="inline-flex items-center gap-1.5">
        <User size={14} className="text-[#B4532A]" />
        {post.author || "Mamunur Rashid"}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Calendar size={14} className="text-[#B4532A]" />
        {formatDate(post.created_at)}
      </span>
      {post.read_time && (
        <span className="inline-flex items-center gap-1.5">
          <Clock size={14} className="text-[#B4532A]" />
          {post.read_time}
        </span>
      )}
    </div>
  );
}

export default function BlogExplorer({
  posts,
  activeSlug,
  view = "listing",
}: BlogExplorerProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const active = posts.find((p) => p.slug === activeSlug) || posts[0];

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.flatMap((p) => tagList(p.tags))))],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const query = search.toLowerCase().trim();

    return posts.filter((post) => {
      const matchesCategory =
        category === "All" || tagList(post.tags).includes(category);

      const matchesSearch =
        !query ||
        [post.title, post.excerpt, post.author, post.tags]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [posts, search, category]);

  const sanitizedContent = DOMPurify.sanitize(active?.content_html || "", {
    USE_PROFILES: { html: true },
  });

  const relatedPosts = posts
    .filter((post) => post.slug !== active?.slug)
    .slice(0, 3);

  if (view === "article") {
    if (!active) {
      return (
        <main className="min-h-screen bg-[#F7F3E7] text-black pt-36 pb-20 px-5">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl font-bold">Article not found</h1>
            <Link href="/blog" className="inline-flex mt-6 text-[#B4532A]">
              Back to Blog <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </main>
      );
    }

    return (
      <main className="min-h-screen bg-[#F7F3E7] text-black pt-16 sm:pt-20 pb-20 px-4 sm:px-6">
        <style jsx global>{`
          .blog-content,
          .blog-content * {
            color: #000000 !important;
          }

          .blog-content a,
          .blog-content a * {
            color: #B4532A !important;
          }

          .blog-content blockquote {
            background-color: #B4532A !important;
            color: #FFFFFF !important;
            border-color: #B4532A !important;
            padding: 20px 24px !important;
            border-radius: 12px !important;
          }

          .blog-content blockquote * {
            color: #FFFFFF !important;
          }

          .blog-content pre {
            background-color: #B4532A !important;
            color: #FFFFFF !important;
          }

          .blog-content pre * {
            color: #FFFFFF !important;
          }

          .blog-content th {
            background-color: #B4532A !important;
            color: #FFFFFF !important;
          }

          .blog-content td {
            color: #000000 !important;
          }

          /* Secondary color for numbered headings and list markers */
          .blog-content .blog-number {
            color: #B4532A !important;
            font-weight: 800 !important;
          }

          .blog-content ol > li::marker,
          .blog-content ul > li::marker {
            color: #B4532A !important;
            font-weight: 700 !important;
          }

          /* Keep article links in the secondary color */
          .blog-content a,
          .blog-content a * {
            color: #B4532A !important;
          }

          /* Secondary boxes always use white text */
          .blog-content blockquote,
          .blog-content pre,
          .blog-content th {
            background-color: #B4532A !important;
            color: #FFFFFF !important;
          }

          .blog-content blockquote *,
          .blog-content pre *,
          .blog-content th * {
            color: #FFFFFF !important;
          }
        `}</style>
        <article className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B4532A] hover:text-black transition-colors mb-10"
          >
            <ArrowLeft size={16} /> Back to all articles
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {tagList(active.tags).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-[#B4532A]/25 bg-[#B4532A]/10 text-[#B4532A] text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.12] tracking-tight font-bold font-space-grotesk">
              {active.title}
            </h1>

            {active.excerpt && (
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-black max-w-3xl">
                {active.excerpt}
              </p>
            )}

            <div className="mt-8 py-5 border-y border-black/10">
              <ArticleMeta post={active} />
            </div>
          </motion.header>

          {active.hero_image_url && (
            <div className="mt-9 overflow-hidden rounded-2xl sm:rounded-3xl bg-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.hero_image_url}
                alt={active.title}
                className="w-full max-h-[520px] object-cover"
              />
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="blog-content text-black mt-10 sm:mt-14 text-[16px] sm:text-[17px] leading-[1.9] text-black
              [&_h1]:text-black [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mt-12 [&_h1]:mb-5
              [&_h2]:text-black [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-5
              [&_h3]:text-black [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-9 [&_h3]:mb-4
              [&_p]:mb-6 [&_p]:leading-[1.9]
              [&_a]:text-[#B4532A] [&_a]:underline [&_a]:underline-offset-4
              [&_ul]:list-disc [&_ul]:pl-7 [&_ul]:mb-6
              [&_ol]:list-decimal [&_ol]:pl-7 [&_ol]:mb-6
              [&_li]:mb-2
              [&_blockquote]:border-l-4 [&_blockquote]:border-[#B4532A] [&_blockquote]:pl-5 [&_blockquote]:py-2 [&_blockquote]:my-8 [&_blockquote]:italic [&_blockquote]:text-black
              [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#B4532A]/10 [&_pre]:text-black [&_pre]:p-5 [&_pre]:my-8
              [&_code]:font-mono [&_code]:text-[0.9em]
              [&_img]:rounded-2xl [&_img]:max-w-full [&_img]:h-auto [&_img]:my-8
              [&_hr]:border-black/10 [&_hr]:my-10
              [&_table]:w-full [&_table]:border-collapse [&_table]:my-8
              [&_th]:bg-[#B4532A] [&_th]:text-white [&_th]:font-bold
              [&_td]:border [&_td]:border-black/10 [&_td]:p-3
              [&_th]:border [&_th]:border-black/10 [&_th]:p-3"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />

          <div className="mt-16 pt-8 border-t border-black/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B4532A] font-semibold">
                Written by
              </p>
              <p className="text-xl font-bold mt-2">
                {active.author || "Mamunur Rashid"}
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B4532A] px-6 py-3 text-white text-sm font-semibold hover:bg-[#B4532A] transition-colors"
            >
              Explore more articles <ArrowRight size={16} />
            </Link>
          </div>

          {relatedPosts.length > 0 && (
            <section className="mt-20">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B4532A]">
                    Keep exploring
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                    More articles
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-sm font-semibold text-[#B4532A] hover:underline"
                >
                  View all
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group rounded-2xl border border-black/10 bg-white p-5 hover:border-[#B4532A]/50 hover:-translate-y-1 transition-all"
                  >
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tagList(post.tags).slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[10px] text-[#B4532A] font-semibold uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-bold text-lg leading-snug group-hover:text-[#B4532A] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-black/55 mt-3 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm text-[#B4532A] font-semibold mt-5">
                      Read article <ArrowRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    );
  }

  const featured = posts[0];

  return (
    <main className="min-h-screen bg-[#F7F3E7] text-black pt-12 sm:pt-16 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-3xl mb-10 sm:mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-[#B4532A] transition-colors mb-8"
          >
            <ArrowLeft size={15} /> Back to Portfolio
          </Link>


          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] font-space-grotesk">
            Thoughts worth
            <br />
            <span className="text-[#B4532A]">sharing.</span>
          </h1>

          <p className="mt-7 text-base sm:text-lg leading-relaxed text-black/60 max-w-2xl">
            Welcome to my corner of the web — a place for my work, ideas, and the journey behind them. 🌱
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="border-y border-black/10 py-24 text-center">
            <BookOpen size={36} className="mx-auto text-[#B4532A] mb-5" />
            <h2 className="text-2xl font-bold">No articles published yet</h2>
            <p className="text-black/55 mt-3">New thoughts and articles are coming soon.</p>
          </div>
        ) : (
          <>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B4532A]">
                    The journal
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                    All articles
                  </h2>
                </div>

                <div className="relative w-full md:w-80 shrink-0">
                  <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full rounded-full border border-black/15 bg-[#F2EBD5] py-3 pl-11 pr-5 text-sm text-black placeholder:text-black/40 outline-none focus:border-[#B4532A] transition-colors"
                  />
                </div>
              </div>

              <div className="blog-category-scrollbar flex w-full gap-2 overflow-x-auto pb-3 mb-8">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                      category === item
                        ? "bg-[#B4532A] text-white"
                        : "bg-[#F2EBD5] border border-black/10 text-black/65 hover:border-[#B4532A]/50 hover:text-[#B4532A]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <p className="text-xs text-black/45 mb-6">
                Showing {filteredPosts.length} of {posts.length} articles
              </p>

            {featured && (
              <section className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-px bg-[#B4532A]" />
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B4532A]">
                    Featured article
                  </span>
                </div>

                <Link
                  href={`/blog/${featured.slug}`}
                  className="group flex flex-row items-stretch gap-3 sm:gap-7 overflow-hidden rounded-2xl border border-black/10 bg-[#F2EBD5] p-2.5 sm:p-5 hover:border-[#B4532A]/50 transition-all duration-300"
                >
                  <div className="relative w-[76px] sm:w-[180px] shrink-0 h-[125px] min-h-0 self-start sm:h-auto sm:min-h-[175px] sm:self-stretch overflow-hidden rounded-xl bg-[#EAE3D4]">
                    {featured.hero_image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={featured.hero_image_url}
                        alt={featured.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen size={36} strokeWidth={1} className="text-[#B4532A]/40" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 py-1 sm:py-2 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                      {tagList(featured.tags).slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#B4532A] bg-[#B4532A]/10 px-2.5 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="text-base sm:text-2xl lg:text-3xl font-bold leading-snug font-space-grotesk group-hover:text-[#B4532A] transition-colors">
                      {featured.title}
                    </h2>

                    <p className="text-[11px] sm:text-sm text-black/60 leading-snug sm:leading-relaxed mt-1.5 sm:mt-2 line-clamp-2 sm:line-clamp-3">
                      {featured.excerpt}
                    </p>

                    <div className="mt-3">
                      <ArticleMeta post={featured} />
                    </div>

                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#B4532A] font-semibold mt-3">
                      Read featured article
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </section>
            )}
            <section>
              {filteredPosts.length === 0 ? (
                <div className="py-16 text-center border-y border-black/10">
                  <Search size={30} className="mx-auto text-[#B4532A] mb-4" />
                  <h3 className="text-xl font-bold">No matching articles</h3>
                  <p className="text-sm text-black/55 mt-2">
                    Try another search term or category.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                    }}
                    className="mt-5 text-sm font-semibold text-[#B4532A] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {filteredPosts
                    .filter((post) => post.slug !== featured?.slug)
                    .map((post, index) => (
                      <motion.article
                        key={post.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                        className="group flex flex-row items-stretch gap-4 sm:gap-7 rounded-2xl border border-black/10 bg-white p-3 sm:p-5 hover:border-[#B4532A]/50 transition-all duration-300"
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          className="relative w-[105px] sm:w-[180px] shrink-0 min-h-[145px] sm:min-h-[165px] overflow-hidden rounded-xl bg-[#EAE3D4]"
                        >
                          {post.hero_image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={post.hero_image_url}
                              alt={post.title}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <BookOpen size={36} strokeWidth={1} className="text-[#B4532A]/40" />
                            </div>
                          )}
                        </Link>

                        <div className="min-w-0 flex-1 py-1 sm:py-2 flex flex-col justify-center">
                          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                            {tagList(post.tags).slice(0, 2).map((tag) => (
                              <span key={tag} className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#B4532A]">
                                <Tag size={11} /> {tag}
                              </span>
                            ))}
                          </div>

                          <Link href={`/blog/${post.slug}`}>
                            <h3 className="text-lg sm:text-2xl font-bold leading-snug font-space-grotesk group-hover:text-[#B4532A] transition-colors">
                              {post.title}
                            </h3>
                          </Link>

                          <p className="text-xs sm:text-sm leading-relaxed text-black/55 mt-2 line-clamp-3">
                            {post.excerpt}
                          </p>

                          <div className="mt-3">
                            <ArticleMeta post={post} />
                          </div>

                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B4532A] mt-3 hover:gap-3 transition-all"
                          >
                            Read article <ArrowRight size={15} />
                          </Link>
                        </div>
                      </motion.article>
                    ))}
                </div>              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
















