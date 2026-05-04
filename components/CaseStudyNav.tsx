"use client";

import { useState } from "react";
import Link from "next/link";

const RESUME_URL =
  "https://drive.google.com/file/d/1dvqH6lYQ_7dv0gXbxHfcCXoRDAYuYDX6/view?usp=sharing";

interface Props {
  nextHref?: string;
}

export default function CaseStudyNav({ nextHref = "#next-project" }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        className="sticky top-0 z-[100] h-14 flex items-center justify-between bg-bg"
        style={{ borderBottom: "0.5px solid var(--color-border)", padding: "0 48px" }}
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.2px]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
          Sharon S Kong
        </Link>

        {/* Desktop right */}
        <div className="flex items-center gap-6 max-[480px]:hidden">
          <Link
            href="/#work"
            className="text-[13px] text-ink-mid hover:text-ink transition-colors duration-[120ms]"
          >
            ← All work
          </Link>
          <a
            href={nextHref}
            className="inline-flex items-center gap-1.5 text-[13px] text-ink-mid hover:text-ink hover:border-border-mid transition-colors duration-[120ms] px-3.5 py-1.5 rounded-full"
            style={{ border: "0.5px solid var(--color-border)" }}
          >
            Next project →
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="hidden max-[480px]:flex flex-col justify-center gap-[5px] w-8 h-8 bg-transparent border-none cursor-pointer p-1"
        >
          <span
            className={`block h-px w-full bg-ink transition-transform duration-200 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-full bg-ink transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-full bg-ink transition-transform duration-200 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed top-14 left-0 right-0 bg-bg z-[99] flex flex-col py-2 pb-4"
          style={{ borderBottom: "0.5px solid var(--color-border)" }}
        >
          <Link
            href="/"
            className="text-[15px] text-ink-mid px-6 py-3 hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/#work"
            className="text-[15px] text-ink-mid px-6 py-3 hover:text-ink"
            onClick={() => setOpen(false)}
          >
            All work
          </Link>
          <Link
            href="/about"
            className="text-[15px] text-ink-mid px-6 py-3 hover:text-ink"
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] text-ink-mid px-6 py-3 hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Resume
          </a>
        </div>
      )}
    </>
  );
}
