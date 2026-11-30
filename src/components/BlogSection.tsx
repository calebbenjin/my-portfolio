"use client";

import React, { useState } from "react";
import Link from "next/link";
import { blogPosts } from "@/constant";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ALL = "All";
const topics = [ALL, ...Array.from(new Set(blogPosts.map((post) => post.topic)))];

const BlogSection = () => {
  const [activeTopic, setActiveTopic] = useState(ALL);
  const reduceMotion = useReducedMotion();

  const visiblePosts =
    activeTopic === ALL
      ? blogPosts
      : blogPosts.filter((post) => post.topic === activeTopic);

  return (
    <section id="blog" className="mt-20">
      <div className="flex items-center justify-between mb-8 border-t border-zinc-400 dark:border-zinc-800/60 pt-10">
        <h2 className="text-xs text-zinc-800 dark:text-zinc-500 uppercase tracking-widest font-bold">
          Writing
        </h2>
        <span className="text-xs text-zinc-600 dark:text-zinc-500">
          {visiblePosts.length} {visiblePosts.length === 1 ? "post" : "posts"}
        </span>
      </div>

      {/* Topic filter */}
      <div
        role="group"
        aria-label="Filter posts by topic"
        className="flex flex-wrap gap-2 mb-8"
      >
        {topics.map((topic) => {
          const active = topic === activeTopic;
          return (
            <button
              key={topic}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveTopic(topic)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 ${
                active
                  ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100"
                  : "text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {topic}
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
        <AnimatePresence initial={false} mode="popLayout">
          {visiblePosts.map((post) => {
            const content = (
              <>
                <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700">
                    {post.topic}
                  </span>
                  {post.href ? (
                    <span>
                      {[post.date, post.readTime].filter(Boolean).join(" · ")}
                    </span>
                  ) : (
                    <span>Coming soon</span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-zinc-100 flex items-start gap-1.5">
                  {post.title}
                  {post.href && (
                    <ArrowUpRight
                      size={14}
                      className="mt-1 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {post.excerpt}
                </p>
              </>
            );

            return (
              <motion.li
                key={post.title}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {post.href ? (
                  <Link
                    href={post.href}
                    target={post.href.startsWith("http") ? "_blank" : undefined}
                    rel={post.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group block py-6 px-1 -mx-1 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors duration-200"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="py-6 opacity-80">{content}</div>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </section>
  );
};

export default BlogSection;
