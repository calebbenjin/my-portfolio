"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { launches, type Launch } from "@/constant";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const statusStyles: Record<Launch["status"], string> = {
  Live: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  "In validation": "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  Building: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};

const LaunchesSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="launches" className="mt-20">
      <div className="flex items-center justify-between mb-4 border-t border-zinc-400 dark:border-zinc-800/60 pt-10">
        <h2 className="text-xs text-zinc-800 dark:text-zinc-500 uppercase tracking-widest font-bold">
          Product Launches
        </h2>
        <span className="text-xs text-zinc-600 dark:text-zinc-500">
          {launches.length} {launches.length === 1 ? "product" : "products"}
        </span>
      </div>
      <p className="mb-10 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
        Products I build and launch through{" "}
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Eachblock</span>.
        Each one starts as an idea we test with real users before we build it out.
      </p>

      <div className="space-y-16">
        {launches.map((launch) => (
          <motion.article
            key={launch.name}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
          >
            {launch.image && (
              <div className="group/image mb-6 overflow-hidden rounded-xl ring-1 ring-black/5 dark:ring-white/5 bg-zinc-100 dark:bg-zinc-900">
                <Image
                  src={launch.image.src}
                  alt={launch.image.alt}
                  width={launch.image.width}
                  height={launch.image.height}
                  sizes="(min-width: 1024px) 52vw, 92vw"
                  className="w-full h-auto motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/image:scale-[1.02]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[launch.status]}`}>
                {launch.status}
              </span>
              {launch.launched && (
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Launched {launch.launched}
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              {launch.name}
              <span className="text-zinc-500 dark:text-zinc-400 font-normal ml-2 text-base">
                — {launch.tagline}
              </span>
            </h3>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {launch.description}
            </p>

            {launch.href && (
              <Link
                href={launch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-zinc-900 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 rounded-lg px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200"
              >
                Visit {launch.name} <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default LaunchesSection;
