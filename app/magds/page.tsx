import type { Metadata } from "next";
import Link from "next/link";
import PasswordGate from "@/components/PasswordGate";
import CaseStudyNav from "@/components/CaseStudyNav";
import Footer from "@/components/Footer";
import SidebarNav from "@/components/SidebarNav";
import Carousel from "@/components/Carousel";
import { CsImage, CsImagePair } from "@/components/CsImage";

export const metadata: Metadata = {
  title: "Design systems: creating order out of chaos — Sharon S Kong",
};

const SECTIONS = [
  { id: "problem", num: "01", label: "Problem" },
  { id: "process", num: "02", label: "Process" },
  { id: "outcomes", num: "03", label: "Outcomes" },
];

export default function Magds() {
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
          <span>Magnetic Design System</span>
        </div>

        <h1
          className="text-ink mb-4 max-[768px]:text-[32px] max-[480px]:text-[26px] max-[480px]:tracking-[-1px]"
          style={{ fontFamily: "var(--font-sans)", fontSize: "44px", fontWeight: 500, lineHeight: "1.1", letterSpacing: "-1.5px", maxWidth: "700px" }}
        >
          Design systems: creating{" "}
          <span style={{ color: "var(--color-accent)" }}>order</span> out of chaos
        </h1>
        <p
          className="text-ink-mid mb-10"
          style={{ fontSize: "15px", lineHeight: "1.65", maxWidth: "620px" }}
        >
          Bringing order, consistency, and a bold new visual language to one of enterprise networking&apos;s most widely used products.
        </p>

        {/* Meta grid */}
        <div
          className="grid grid-cols-4 max-[768px]:grid-cols-2"
          style={{ borderTop: "0.5px solid var(--color-border)", borderLeft: "0.5px solid var(--color-border)" }}
        >
          {[
            { label: "Role", value: "Lead Designer" },
            { label: "Company", value: "Cisco Meraki" },
            { label: "Project", value: "Design Systems" },
            { label: "Year", value: "2020–2022" },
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

            <div className="text-accent mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>So it begins</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              The Cisco Meraki Dashboard is the center for thousands of enterprise networks worldwide.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Customers like Applebee&apos;s, Starbucks, and IHG Hotels — parent company of Holiday Inn and dozens of other brands — rely on it daily to manage their network infrastructure. At that scale, consistency isn&apos;t just a design preference. It&apos;s a business requirement.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              And yet, for years, the Dashboard had none.
            </p>

            <CsImage src="/images/magds-problem.png" alt="Dashboard problem — fragmented visual language" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              There was no central design system. No shared component library. Designers worked from personal files and tribal knowledge. Engineers made judgment calls on spacing, color, and typography independently, often diverging from one another. The codebase had accumulated more than 70 unique shades of gray and over 30 distinct blues, mostly hardcoded, and sometimes in-line. Every team was effectively building in isolation, and it showed.
            </p>

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              More than 70 unique grays. More than 30 unique blues. Hardcoded.
            </h2>

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The product&apos;s visual language hadn&apos;t meaningfully evolved since the early 2000s. For existing customers, that stasis had become a comfort. They&apos;d built workflows around an unchanging interface and resisted updates that disrupted their habits. But for new customers evaluating enterprise tools, the dated look was starting to cost deals.
            </p>

            <Carousel
              slides={[
                { src: "/images/magds-before-devicelist.png", alt: "Before — Device list page" },
                { src: "/images/magds-before-insight-licensing.png", alt: "Before — Insight and licensing page" },
              ]}
              caption="Before — pre-redesign Dashboard pages"
            />

            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The problem was clear. What it needed was a champion.
            </p>
          </div>

          {/* ── PROCESS ──────────────────────────────────── */}
          <div id="section-process" className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Process</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <div className="text-accent mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>The backstory</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Before a single component could be designed, the project had to be sold.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              As a senior designer who had once been the interim UX Design Team Lead, my first task wasn&apos;t design work — it was organizational work. I needed to build a case compelling enough to secure leadership buy-in and critical resource commitments from teams across the organization who would eventually need to refactor their portion of the Dashboard using the new system.
            </p>

            <CsImage src="/images/magds-timeline.png" alt="Project timeline" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              That meant clearly defining the problem, identifying what success would look like, and projecting realistic timelines. Once leads across the organization were aligned on the vision and prepared to commit resources, we could begin work in earnest.
            </p>

            <CsImage src="/images/magds-staffing.png" alt="Team staffing plan" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Part of that resourcing was hiring: remote front-end engineers, a UX writer, and a design agency (
              <a href="https://designmap.com/" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>DesignMap</a>
              ) to partner with us and provide additional design capacity when our internal designers needed to focus on product-specific work.
            </p>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Defining the Vision</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              With the team in place, we turned to the question of what the new Dashboard should actually <em>feel</em> like.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The product design team aligned early with the marketing design team, who were simultaneously rolling out a brand refresh across Meraki. We established three core design principles that would guide every decision: <strong>Simplified, Trusted, and Empowered.</strong>
            </p>

            <CsImage src="/images/magds-principles.png" alt="Three core design principles: Simplified, Trusted, Empowered" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The team generated multiple iterations of key Dashboard screens and tested them with end customers to gauge which directions communicated the brand most effectively.
            </p>

            <CsImage src="/images/magds-visualexploration.png" alt="Visual direction explorations" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              We ran regular surveys with internal stakeholders with every round of design to keep feedback flowing from all directions. That research converged into a style tile and a set of aspirational core designs — a north star the team could build toward.
            </p>

            <Carousel
              slides={[
                { src: "/images/magds-mode-light.png", alt: "Light mode — aspirational design", maxWidth: "70%" },
                { src: "/images/magds-mode-dark.png", alt: "Dark mode — aspirational design", maxWidth: "70%" },
                { src: "/images/magds-styletile.png", alt: "Style tile — direction and mood" },
              ]}
              caption="Style tile and light / dark mode explorations"
            />

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>The great audit</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The design and engineering teams got to work on the ground truth: an audit of pages and components in Dashboard. Each page was assessed for complexity and assigned a timeline for migration to the new system.
            </p>

            <CsImage src="/images/magds-prioritization.png" alt="Page prioritization matrix" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              From that inventory, engineering, product design, and product management collaborated to build a prioritized roadmap — identifying low-effort, high-impact pages for early wins that would build momentum, while also flagging high-effort, high-impact pages that needed to start early given their complexity.
            </p>

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              The engineering work was critical because it meant that the Dashboard didn&apos;t just <em>look</em> more modern — it would actually load quicker and feel smoother.
            </h2>

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The component index followed the same logic. Design and engineering worked together to catalog existing components and map them to common page templates: overview pages, list pages, form pages, and so on. That index became the backbone of the component library roadmap.
            </p>

            <CsImage src="/images/magds-index.png" alt="Component index — master list of all components and status" />

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Atoms First</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              We built from the ground up — atoms before molecules, foundations before features. Color tokens, spacing values, typography scales. We knew some of these foundational decisions would need revisiting as we encountered edge cases and accessibility requirements, and they did.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The approach was deliberately conservative. We weren&apos;t reimagining components or changing their behavior. We were translating them — taking what existed and making it consistent, standards-compliant, and extensible.
            </p>

            <CsImagePair
              images={[
                { src: "/images/magds-status-client.png", alt: "Status component — client view" },
                { src: "/images/magds-status-device.png", alt: "Status component — device view" },
              ]}
            />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              It was a massive exercise in organization and categorization. There was no part of Dashboard left untouched, no stone unturned.
            </h2>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Sandbox Sessions</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              One of the practices that worked really well was something we called <strong>Sandbox sessions</strong> — open working sessions where members of the broader Meraki design team could come in and try rebuilding their own screens using the new Figma component library.
            </p>

            <CsImage src="/images/magds-sandbox.png" alt="Sandbox session — designers working with the new component library" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              It served two purposes simultaneously: designers learned the component and variant system in low-stakes, hands-on batches, and their feedback directly shaped how we structured and documented the library.
            </p>

            <CsImage src="/images/magds-sandbox-review.png" alt="Sandbox session review" />

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Governance and Growth</div>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              A design system without governance is just a snapshot. It becomes outdated the moment it ships.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              To give the system longevity, we built a tiered governance model that balanced standardization with the reality that product teams would always need to innovate.
            </p>

            <CsImage src="/images/magds-governance.png" alt="Governance model" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Designers could propose new components, make a case for how broadly applicable they&apos;d be, and with the design system team&apos;s review and sometimes active collaboration, get them added to the library.
            </p>

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              We built something meant to grow.
            </h2>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Launch</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Once we had foundations, globals, and the core components ready, we launched the new system internally.
            </p>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              We called it Magnetic.
            </h2>

            <CsImage src="/images/magds-meetmagnetic.png" alt="Meet Magnetic — the new design system" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              When a page had been refactored and rewritten using the new library, it was <strong>magnetized</strong>. It sounds like a small thing, but shared language made the work feel like a movement rather than a chore. We even had a little horseshoe magnet as the project mascot.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              To help the broader organization navigate the transition, we created a decision tree and supporting documentation for development teams.
            </p>

            <CsImage src="/images/magds-decisiontree.png" alt="Decision tree for development teams" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The pilot rollout was carefully staged. We started subtly with a font update that got an opinionated post on the subreddit r/meraki. Then we updated the main navigation, a huge visual shift, followed by a curated mix of high-impact top-level pages.
            </p>

            <CsImage src="/images/magds-pilotfeedback.png" alt="Pilot feedback and rollout monitoring" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Every change was coordinated with support teams, monitored closely by our PMs, and communicated proactively. We learned quickly that the sequencing and communication mattered as much as the design itself.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              It was a useful reminder that for customers who live in the Dashboard every day, change itself carries a cost — regardless of whether the end result is better. That tension shaped how we approached the rollout.
            </p>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Take a look at some before and after screens.
            </h2>

            <Carousel
              slides={[
                { src: "/images/magds-beforeafter.png", alt: "Before and after — overview" },
                { src: "/images/magds-beforeafter-1.png", alt: "Before and after — page 1" },
                { src: "/images/magds-beforeafter-2.png", alt: "Before and after — page 2" },
                { src: "/images/magds-beforeafter-3.png", alt: "Before and after — page 3" },
              ]}
              caption="Before and after — refactored Dashboard pages"
            />
          </div>

          {/* ── OUTCOMES ─────────────────────────────────── */}
          <div id="section-outcomes" className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Outcome</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The reaction across the organization was mixed in a good way. Engineers and designers were genuinely excited about working with a clean, consistent library. There was also some grumbling about the scope of refactoring required to migrate existing pages.
            </p>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              But the structural benefits were immediate and lasting.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Onboarding new designers and engineers became meaningfully faster. The shared language of the system reduced friction in design-to-engineering handoff. Teams that once debated which shade of blue to use could spend that time building.
            </p>

            <CsImage src="/images/magds-grayscale.png" alt="Unified color palette" maxWidth="60%" />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              We went from more than 70 unique grays and 30+ unique blues to a single, defined palette.
            </h2>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Beyond Meraki</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Word traveled. Other teams inside Cisco started asking if they could use Magnetic — not just the component library, but the design language itself. What had started as a Meraki initiative became the seed of a much larger cross-functional effort, eventually touching multiple Cisco product lines and recent acquisitions.
            </p>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              I was asked to lead workshops to help reimagine Cisco&apos;s other entities using Magnetic&apos;s design language, and we started calling it the Platform Suite.
            </h2>

            <Carousel
              slides={[
                { src: "/images/magds-nexusafter.jpg", alt: "Nexus — after Magnetic applied" },
                { src: "/images/magds-nexusbefore.jpg", alt: "Nexus — before Magnetic" },
              ]}
              caption="Nexus — after and before Magnetic"
            />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Today, at least five distinct business units at Cisco use Magnetic&apos;s core design system and component library.
            </h2>
            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              But that&apos;s a whole other case study.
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
            href="/matterhaul"
            className="grid items-center gap-5 py-5 pb-7 text-ink no-underline transition-colors duration-[120ms] hover:bg-bg-warm hover:-mx-12 hover:px-12 max-[768px]:hover:-mx-6 max-[768px]:hover:px-6"
            style={{ gridTemplateColumns: "52px 1fr auto" }}
          >
            <div className="w-[52px] h-[52px] overflow-hidden flex-shrink-0" style={{ border: "0.5px solid var(--color-border)" }}>
              <img src="/images/mh-favicon.svg" alt="Matterhaul" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-medium text-ink mb-0.5" style={{ fontSize: "14px", letterSpacing: "-0.3px" }}>AI-driven quote builder for the built world</div>
              <div className="text-[12px] text-ink-soft">Designing the human layer of an AI-powered platform for the distribution industry</div>
            </div>
            <span className="text-[18px] text-border-mid transition-all duration-150 group-hover:text-ink group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>

      <Footer />
    </PasswordGate>
  );
}
