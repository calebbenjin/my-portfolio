"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { ResumeModal } from "./ResumeModal";
import Link from "next/link";
import EmailContact from "./EmailContact";
import { AiOutlineLinkedin } from "react-icons/ai";

const externalLinks = [
  {
    icon: <AiOutlineLinkedin size={14} />,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/calebbenjin/",
  },
];

const UserProfile = () => {
  const [showResume, setShowResume] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="flex flex-col items-center text-center lg:pt-16"
      >
        <div className="w-32 h-32 sm:w-40 sm:h-40 xl:w-50 xl:h-50 rounded-full overflow-hidden ring-1 ring-black/10 dark:ring-white/10 border-4 border-zinc-100 dark:border-orange-500 shadow-lg">
          <Image
            src="/caleb-profile-image.jpg"
            alt="Caleb Benjamin"
            width={400}
            height={400}
            priority
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-8 flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-xs text-zinc-600 dark:text-zinc-400 uppercase tracking-widest font-medium">
            Open to DevOps Engineer Roles
          </span>
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight text-balance text-zinc-900 dark:text-white">
          Hello, I&apos;m Caleb Benjamin.
        </h1>
        <p className="mt-4 max-w-xl text-base xl:text-lg text-zinc-600 dark:text-zinc-300">
          Senior Frontend Engineer - DevOps Engineer - Serial Entrepreneur -
          Founded{" "}
          <span className="font-bold text-zinc-900 italic dark:text-white">
            Flowboc
          </span>{" "}
          &{" "}
          <span className="font-bold text-zinc-900 italic dark:text-white">
            Eachblock
          </span>
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {/* <button
              onClick={() => setShowResume(true)}
              className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-500 rounded-lg px-3 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              <FileText size={12} />
              View Resume
            </button> */}
          <EmailContact className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-600 rounded-lg px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-200" />
          {externalLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-600 rounded-lg px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-200"
            >
              {link.icon}
              {link.label}
              <ArrowUpRight
                size={12}
                className="text-zinc-400 dark:text-zinc-600"
              />
            </Link>
          ))}
        </div>
      </motion.div>

      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
    </>
  );
};

export default UserProfile;
