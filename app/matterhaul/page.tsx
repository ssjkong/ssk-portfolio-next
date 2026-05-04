import type { Metadata } from "next";
import Link from "next/link";
import PasswordGate from "@/components/PasswordGate";
import CaseStudyNav from "@/components/CaseStudyNav";
import Footer from "@/components/Footer";
import SidebarNav from "@/components/SidebarNav";
import Carousel from "@/components/Carousel";
import { CsImage } from "@/components/CsImage";

export const metadata: Metadata = {
  title: "AI-driven quote builder for the built world — Sharon S Kong",
};

const SECTIONS = [
  { id: "problem", num: "01", label: "Problem" },
  { id: "process", num: "02", label: "Process" },
  { id: "outcomes", num: "03", label: "Outcomes" },
];

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="my-7"
      style={{
        background: "var(--color-bg-warm)",
        borderLeft: "2px solid var(--color-border-mid)",
        padding: "20px 24px",
      }}
    >
      <div className="text-ink italic" style={{ fontSize: "15px", lineHeight: "1.6" }}>
        {children}
      </div>
    </div>
  );
}

export default function Matterhaul() {
  return (
    <PasswordGate>
      <CaseStudyNav />

      {/* ── HEADER ───────────────────────────────────────────── */}
      <div
        className="max-w-[1080px] mx-auto max-[768px]:px-6 max-[480px]:px-4"
        style={{ padding: "40px 48px 0" }}
      >
        <div className="flex items-center gap-2 mb-7" style={{ fontSize: "11px", color: "var(--color-ink-soft)" }}>
          <Link href="/" className="hover:text-ink transition-colors duration-[120ms]">Home</Link>
          <span style={{ color: "var(--color-border-mid)" }}>/</span>
          <span>Matterhaul Quote Builder</span>
        </div>

        <h1
          className="text-ink mb-4 max-[768px]:text-[32px] max-[480px]:text-[26px] max-[480px]:tracking-[-1px]"
          style={{ fontFamily: "var(--font-sans)", fontSize: "44px", fontWeight: 500, lineHeight: "1.1", letterSpacing: "-1.5px", maxWidth: "700px" }}
        >
          AI-driven <span style={{ color: "var(--color-accent)" }}>quote builder</span>
          <br />
          for the built world
        </h1>
        <p className="text-ink-mid mb-10" style={{ fontSize: "15px", lineHeight: "1.65", maxWidth: "620px" }}>
          Designing the human layer of an AI-powered platform for the distribution industry.
        </p>

        <div
          className="grid grid-cols-4 max-[768px]:grid-cols-2"
          style={{ borderTop: "0.5px solid var(--color-border)", borderLeft: "0.5px solid var(--color-border)" }}
        >
          {[
            { label: "Role", value: "Lead Designer" },
            { label: "Company", value: "Matterhaul Inc." },
            { label: "Project", value: "Web Application" },
            { label: "Year", value: "2025" },
          ].map((m) => (
            <div
              key={m.label}
              className="px-5 py-4"
              style={{ borderRight: "0.5px solid var(--color-border)", borderBottom: "0.5px solid var(--color-border)" }}
            >
              <div className="text-ink-ghost mb-1" style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}>{m.label}</div>
              <div className="text-[13px] text-ink">{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BODY ─────────────────────────────────────────────── */}
      <div
        className="max-w-[1080px] mx-auto grid items-start max-[768px]:block max-[768px]:px-6 max-[480px]:px-4"
        style={{ padding: "0 48px", gridTemplateColumns: "168px 1fr" }}
      >
        <SidebarNav sections={SECTIONS} />

        <main
          className="min-w-0 max-[768px]:border-l-0 max-[768px]:pt-8 max-[768px]:pb-16"
          style={{ padding: "40px 0 80px 44px", borderLeft: "0.5px solid var(--color-border)" }}
        >
          {/* ── PROBLEM ──────────────────────────────────── */}
          <div id="section-problem">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Problem</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              The construction supply industry relies on phone calls, paper, and knowing the right person.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              While this system has held up for a long time, it&apos;s slow and shops lose potential jobs when they can&apos;t respond quickly.
            </p>
            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Matterhaul is building the AI-native operating system for the built world — helping distributors and their partners replace disconnected, manual processes with a connected, intelligent platform. I joined as a freelance designer to help shape a key early piece of that product: the moment a salesperson turns a customer&apos;s need into a quote.
            </p>
          </div>

          {/* ── PROCESS ──────────────────────────────────── */}
          <div id="section-process" className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Process</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <div className="text-accent mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Discover</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>Research</h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              I partnered with the founding team to run research sessions with local construction shops, from lumberyards to high-end kitchen and bath showrooms. Each shop had deep domain expertise, its own vocabulary, and its own version of the same underlying mess. We sat down with salespeople and managers to observe and understand their workflow.
            </p>

            <CsImage
              src="/images/mh-research_lutz.jpg"
              alt="Research session at a local construction shop"
              caption="On-site research at construction supplier location in SF, CA"
            />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              What was clear was how much institutional knowledge was needed to do the job, and how that system didn&apos;t scale well. One shop estimated they missed roughly 2 out of 3 potential jobs simply because no one was available to pick up the phone.
            </p>

            <Callout>
              They showed us the calculator app sitting open next to their quoting tool — manually marking up prices, line by line.
            </Callout>

            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The problem wasn&apos;t their expertise, it was the outdated tools they used to manage the work. The opportunity to make a real difference here was enormous.
            </p>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Define</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              At the end of the day, these shops want to do one thing well: get accurate orders delivered to their customers, fast. That means being responsive, technically sharp, and easy to work with. Every hour spent fighting a slow tool is an hour not spent winning the next job.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              We mapped the full pipeline — first contact, quote, sign-off, delivery — and decided to focus on the front end: quote generation.
            </p>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              A faster quote could be the difference between winning or losing the job.
            </h2>

            <CsImage src="/images/mh-workflow.png" alt="Full pipeline map — first contact through delivery" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The broader vision for this phase of the process was an AI-powered end-to-end workflow:
            </p>
            <ul className="text-ink-mid mb-4 pl-5" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              <li>A voice agent to capture phone orders so nothing falls through the cracks</li>
              <li>A paper-to-PDF flow for converting handwritten or legacy quotes</li>
              <li>An AI communications layer for ongoing customer updates</li>
              <li>And at the center of it all — the Quote Builder, the human-facing workspace where salespeople could actually do their job</li>
            </ul>
            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Designing the Quote Builder also meant designing the place where human expertise and AI infrastructure meet, which felt like the most important design problem to get right.
            </p>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Develop</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              I designed the Quote Builder, starting with wireframes and working closely with engineers to build the tool, followed by tight feedback and iteration loops with real users.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The engineers had done serious backend work building a searchable database of brands and products across construction verticals. That was the foundation everything else depended on.
            </p>

            <CsImage src="/images/mh-quoteworkflow.png" alt="Quote workflow — whiteboard session mapping the quote process" maxWidth="60%" />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              The main design challenge was density.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Construction quotes are long and messy — lots of product types, varying stock availability, customer-specific pricing. The interface had to carry a lot of weight without feeling heavy.
            </p>

            <Carousel
              slides={[
                { src: "/images/mh-wireframe1-quoteslist.png", alt: "Wireframe — quotes list" },
                { src: "/images/mh-wireframe2-newquote.png", alt: "Wireframe — new quote" },
                { src: "/images/mh-wireframe3-quotebuilder.png", alt: "Wireframe — quote builder" },
              ]}
              caption="Wireframes — quotes list, new quote, and quote builder"
            />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              While we wanted to make everything as seamless as possible, some constraints came from the technology. We also received feedback from users:
            </p>
            <ul className="text-ink-mid mb-4 pl-5" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              <li><strong>Larger product images</strong> — small thumbnails weren&apos;t cutting it for people who needed to visually confirm they had the right item</li>
              <li><strong>Keyboard shortcuts</strong> — power users wanted to move fast without touching the mouse</li>
              <li><strong>Inline quote sharing</strong> — the ability to send a quote list directly within an email was a hit</li>
              <li><strong>A browser extension</strong> — one shop asked if they could add products to a quote while browsing a distributor&apos;s site</li>
            </ul>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Every round of testing sharpened the product.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Working closely with the engineering team made the iteration loop fast — we&apos;d test, debrief, and be back at it quickly.
            </p>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Deliver</div>

            <Carousel
              slides={[
                { src: "/images/mh-prototype-quoteslist.png", alt: "Prototype — quotes list" },
                { src: "/images/mh-prototype-quotebuilder.png", alt: "Prototype — quote builder" },
                { src: "/images/mh-prototype-share.png", alt: "Prototype — quote sharing" },
              ]}
              caption="Prototype — quotes list, quote builder, and inline sharing"
            />

            <p className="text-ink-mid mb-7" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Check out the full prototype, built using Figma Make on Claude Sonnet 4.6.
            </p>
            <a
              href="https://www.figma.com/make/UD6giTSZGeT7ZztMWv18UN/Quote-Generation-Flow-Design?t=eF9v3U9oYOmvABAc-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-[11px] bg-ink text-[13px] font-medium tracking-[-0.1px] transition-colors duration-[120ms] hover:bg-[#2d2c28] active:scale-[0.98]"
              style={{ color: "var(--color-bg)" }}
            >
              View Prototype →
            </a>
          </div>

          {/* ── OUTCOMES ─────────────────────────────────── */}
          <div id="section-outcomes" className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Outcome</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <div className="text-accent mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Beta</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              We launched a beta in Berkeley, CA.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The Quote Builder is currently in beta with one of the shops we partnered with during the research and iteration phase — an awesome shop called Ashby Lumber with a location in Berkeley, CA.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The early feedback has been genuinely encouraging. Salespeople said it was significantly faster to find and input products than their old tool. Training junior staff has gotten easier too.
            </p>

            <Callout>
              It&apos;s much easier to train junior salespeople — everything is in one product and the flow is just straightforward.
            </Callout>

            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              There&apos;s still work ahead. The next big design challenge will be building a communications view to track the back-and-forth that happens before and after a quote is signed. That&apos;s the layer that ties the Quote Builder into the broader AI platform Matterhaul is building, and it&apos;s the kind of problem I love working on.
            </p>
          </div>
        </main>
      </div>

      {/* ── NEXT PROJECT ─────────────────────────────────────── */}
      <div id="next-project" style={{ borderTop: "0.5px solid var(--color-border)", marginTop: "64px" }}>
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="text-ink-ghost pt-5" style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}>
            Next project
          </div>
          <Link
            href="/mkigo"
            className="grid items-center gap-5 py-5 pb-7 text-ink no-underline transition-colors duration-[120ms] hover:bg-bg-warm hover:-mx-12 hover:px-12 max-[768px]:hover:-mx-6 max-[768px]:hover:px-6"
            style={{ gridTemplateColumns: "52px 1fr auto" }}
          >
            <div className="w-[52px] h-[52px] overflow-hidden flex-shrink-0" style={{ border: "0.5px solid var(--color-border)" }}>
              <img src="/images/mkigo-logo.png" alt="Meraki Go" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-medium text-ink mb-0.5" style={{ fontSize: "14px", letterSpacing: "-0.3px" }}>Simplifying networking for small businesses</div>
              <div className="text-[12px] text-ink-soft">Bringing enterprise-grade WiFi management to small business owners who just want it to work</div>
            </div>
            <span className="text-[18px] text-border-mid">→</span>
          </Link>
        </div>
      </div>

      <Footer />
    </PasswordGate>
  );
}
