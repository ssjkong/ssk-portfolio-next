import type { Metadata } from "next";
import Link from "next/link";
import PasswordGate from "@/components/PasswordGate";
import CaseStudyNav from "@/components/CaseStudyNav";
import Footer from "@/components/Footer";
import SidebarNav from "@/components/SidebarNav";
import { CsImage, CsImageGrid } from "@/components/CsImage";

export const metadata: Metadata = {
  title: "Simplifying networking for small businesses — Sharon S Kong",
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

export default function Mkigo() {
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
          <span>Meraki Go</span>
        </div>

        <h1
          className="text-ink mb-4 max-[768px]:text-[32px] max-[480px]:text-[26px] max-[480px]:tracking-[-1px]"
          style={{ fontFamily: "var(--font-sans)", fontSize: "44px", fontWeight: 500, lineHeight: "1.1", letterSpacing: "-1.5px", maxWidth: "700px" }}
        >
          Simplifying networking for small businesses
        </h1>
        <p className="text-ink-mid mb-10" style={{ fontSize: "15px", lineHeight: "1.65", maxWidth: "620px" }}>
          Bringing enterprise-grade WiFi management to small business owners who just want it to work.
        </p>

        <div
          className="grid grid-cols-4 max-[768px]:grid-cols-2"
          style={{ borderTop: "0.5px solid var(--color-border)", borderLeft: "0.5px solid var(--color-border)" }}
        >
          {[
            { label: "Role", value: "Lead Designer" },
            { label: "Company", value: "Cisco Meraki" },
            { label: "Platform", value: "iOS, Android" },
            { label: "Year", value: "2019" },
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
              Cisco Meraki makes some of the most powerful networking hardware in the world — but its products are built for IT professionals managing fleets of devices across enterprise infrastructure.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              When the team was tasked with creating a down-market consumer product for small business owners, the initial approach was simple: strip down the existing enterprise Dashboard and ship it.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              It wasn&apos;t working. Users didn&apos;t understand it. That&apos;s when they brought me in.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              This project was a first for Meraki in more ways than one — not just a new product, but the company&apos;s first real foray into consumer product design. My job was to rethink who we were designing for and build something that actually fit their lives.
            </p>

            <CsImage src="/images/mkigo-website.png" alt="Meraki Go marketing website" />
          </div>

          {/* ── PROCESS ──────────────────────────────────── */}
          <div id="section-process" className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Process</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <div className="text-accent mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Discover</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Before touching the interface, I needed to understand the people we were building for. I partnered with the PM to go find them — online and in-person. We walked into cafes, retail stores, and even a boba shop, asked if we could see their networking setup, and just talked to them about how they managed it.
            </p>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              We found that small business owners generally fell into two groups:
            </p>

            <Callout>
              <strong>The DIY Owner</strong> — scrappy, entrepreneurial, willing to learn if it saves money. They knew guest WiFi was becoming standard, but weren&apos;t always sure how to set it up securely. Some were letting customers onto their main network without realizing the risk.
            </Callout>

            <Callout>
              <strong>The Hands-Off Owner</strong> — more complex needs, less appetite for figuring it out. They&apos;d rather call someone. These users were better served by the enterprise product.
            </Callout>

            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              We made a deliberate call to design for the first group. Knowing who we weren&apos;t building for gave us the clarity to make subsequent decisions with confidence.
            </p>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Define</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Based on the research, the team aligned on a few defining principles:
            </p>
            <ul className="text-ink-mid mb-4 pl-5" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              <li><strong>Mobile-only.</strong> Small business owners aren&apos;t sitting at a desk managing a dashboard. They&apos;re often on the floor, in the back, on the go.</li>
              <li><strong>Plain language over technical jargon.</strong> No SSIDs, no subnets. Just &ldquo;WiFi networks&rdquo; and concepts people already understood.</li>
              <li><strong>Simplified feature set by design.</strong> An intentionally designed set of helpful features to block out the noise.</li>
            </ul>

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              But how could we simplify something as overwhelming as the enterprise Dashboard?
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              To prove the concept, I built a quick prototype: a simple onboarding flow and a connected devices list that explained WiFi networks in plain terms. We tested it with a small group of local IT consultants that serviced small businesses and they provided detailed feedback.
            </p>

            <CsImage src="/images/mkigo-research.png" alt="Research notes and synthesis from small business owner interviews" />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              The prototype changed the energy of the project team.
            </h2>
            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              That early proof of concept became the evidence that helped leadership see we needed dedicated mobile engineers — headcount we got, and that made the real build possible.
            </p>

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Develop</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              With the foundation validated, I moved into designing the full app experience.
            </p>

            <CsImage src="/images/mkigo-touchpoints-whiteboard.jpg" alt="Whiteboard session mapping touchpoints across the Meraki Go experience" />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Onboarding was a priority.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Setting up networking hardware is intimidating, and we needed users to feel confident from the first box-open moment. I created illustrations and simple animations to walk users through physical setup, explain concepts like mesh routing in visual terms, and reduce the anxiety of doing something technical for the first time.
            </p>

            <CsImage src="/images/mkigo-onboarding.png" alt="Meraki Go onboarding flow screens" />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Cross-functional coordination was a significant part of my role.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              I worked with the marketing design team to expand their brand system — taking the logo and color palette they&apos;d established and building it out into a simple design system for the app.
            </p>

            <CsImage src="/images/mkigo-colorsfonts.png" alt="Meraki Go design system — colors and typography" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              I also worked with the hardware and packaging team to make sure the in-box setup guide and the app told the same story, used the same language, and worked seamlessly.
            </p>

            <CsImage src="/images/mkigo-hardwareinstall.png" alt="Meraki Go hardware install guide" />

            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              Next was the WiFi management screens and workflows.
            </h2>

            <CsImageGrid
              images={[
                { src: "/images/mkigo-client.png", alt: "Meraki Go — connected clients view" },
                { src: "/images/mkigo-usage.png", alt: "Meraki Go — network usage insights" },
              ]}
            />

            <div className="text-accent mt-12 mb-2.5" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Deliver</div>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Some notable callouts from the final feature set reflected exactly what the research had surfaced:
            </p>
            <ul className="text-ink-mid mb-4 pl-5" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              <li>Easy guest WiFi setup, clearly separated from secure internal networks</li>
              <li>Bandwidth notification options — alerts when a single device was &ldquo;hogging&rdquo; the network</li>
              <li>Auto-kick after a set time, so a table camper couldn&apos;t monopolize bandwidth all day</li>
              <li>Enhanced security layers for sensitive businesses like dental clinics and law offices</li>
              <li>Business insights: peak traffic hours based on device activity</li>
            </ul>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              I moved on to other projects at Meraki, but the team finalized the build and launched a successful beta, followed by a series of international product launches.
            </p>

            <CsImage src="/images/mkigo-betadoc.png" alt="Meraki Go beta launch documentation" maxWidth="70%" />
          </div>

          {/* ── OUTCOMES ─────────────────────────────────── */}
          <div id="section-outcomes" className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Outcomes</span>
              <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
            </div>

            <Callout>
              <span>It is working like a dream. It was amazingly easy to set up. Even a &ldquo;non techie&rdquo; person like me can set it up easily. Plug it in and download the app and it basically walks you through the steps. Very simple.</span>
              <p className="not-italic mt-3 text-[13px] text-ink-mid"><strong>Dr. David DeLong</strong>, Dentist in Santa Clara</p>
            </Callout>

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              Meraki Go met its goals in the US market and unexpectedly became a significant success in Japan, where it continues to be sold today.
            </p>

            <CsImage src="/images/mkigo-japansite.jpg" alt="Meraki Go Japan marketing site" />

            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The product line was eventually sunset, but its impact didn&apos;t stop there.
            </p>
            <h2 className="text-ink mb-4" style={{ fontSize: "26px", fontWeight: 500, lineHeight: "1.2", letterSpacing: "-0.4px" }}>
              The mobile app screens, patterns, and workflows we designed and built for Meraki Go became the foundation for Cisco Meraki&apos;s first-ever mobile app for its enterprise Dashboard — the product that started all of this.
            </h2>
            <p className="text-ink-mid mb-4" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              The consumer work fed back upstream.
            </p>
            <p className="text-ink-mid" style={{ fontSize: "16px", lineHeight: "1.8" }}>
              This project is proof that strong UX isn&apos;t just about making things look good. It&apos;s about getting out of the building, understanding who you&apos;re really designing for, and having the conviction to make decisions that simplify rather than accommodate everything.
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
            href="/magds"
            className="grid items-center gap-5 py-5 pb-7 text-ink no-underline transition-colors duration-[120ms] hover:bg-bg-warm hover:-mx-12 hover:px-12 max-[768px]:hover:-mx-6 max-[768px]:hover:px-6"
            style={{ gridTemplateColumns: "52px 1fr auto" }}
          >
            <div className="w-[52px] h-[52px] overflow-hidden flex-shrink-0" style={{ border: "0.5px solid var(--color-border)" }}>
              <img src="/images/magds.png" alt="Meraki Design Language System" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-medium text-ink mb-0.5" style={{ fontSize: "14px", letterSpacing: "-0.3px" }}>Meraki Design Language System</div>
              <div className="text-[12px] text-ink-soft">Design systems: creating order out of chaos</div>
            </div>
            <span className="text-[18px] text-border-mid">→</span>
          </Link>
        </div>
      </div>

      <Footer />
    </PasswordGate>
  );
}
