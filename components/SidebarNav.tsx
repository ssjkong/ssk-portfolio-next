"use client";

import { useEffect, useState } from "react";

interface Section {
  id: string;
  num: string;
  label: string;
}

export default function SidebarNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY + 120;
      let current = sections[0]?.id ?? "";
      for (const s of sections) {
        const el = document.getElementById("section-" + s.id);
        if (el && el.offsetTop <= scrollY) current = s.id;
      }
      setActive(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <aside className="hidden md:flex sticky top-14 pt-10 pb-10 flex-col">
      <div className="text-[9px] tracking-[1.5px] uppercase text-ink-ghost mb-4">
        Contents
      </div>
      <nav className="flex flex-col">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#section-${s.id}`}
              className={`flex items-center gap-2.5 py-[9px] pr-3 border-l-2 no-underline transition-all duration-[120ms] ${
                isActive
                  ? "border-l-accent bg-accent-light pl-3"
                  : "border-l-transparent pl-0 hover:pl-1"
              }`}
            >
              <span
                className={`text-[9px] w-3.5 flex-shrink-0 ${
                  isActive ? "text-accent-text" : "text-ink-ghost"
                }`}
              >
                {s.num}
              </span>
              <span
                className={`text-[14px] transition-colors duration-[120ms] ${
                  isActive
                    ? "text-ink font-medium"
                    : "text-ink-soft hover:text-ink-mid"
                }`}
              >
                {s.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
