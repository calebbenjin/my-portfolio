import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const portfolioLinks = [
  { label: "Frontend portfolio", href: "https://frontend.calebbenjamin.com/" },
  { label: "DevOps portfolio", href: "https://devops.calebbenjamin.com/" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-10 mt-20 border-t border-zinc-300 dark:border-zinc-600">
      <nav aria-label="Other portfolios" className="flex flex-wrap gap-3 mb-8">
        {portfolioLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-600 rounded-lg px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-200"
          >
            {link.label}
            <ArrowUpRight size={12} className="text-zinc-400 dark:text-zinc-600" aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-between">
        <p className="text-xs text-zinc-600 dark:text-zinc-400 ">
          © {currentYear} Caleb Benjamin
        </p>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;
