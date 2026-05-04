import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const RESUME_URL =
  "https://drive.google.com/file/d/1dvqH6lYQ_7dv0gXbxHfcCXoRDAYuYDX6/view?usp=sharing";

const caseStudies = [
  {
    href: "/magds",
    img: "/images/magds-card.png",
    alt: "Meraki Design Language System",
    year: "2022",
    title: "Design systems: creating order out of chaos",
    subtitle:
      "Founding the first unified design system at Cisco Meraki — token architecture, component library, and governance model adopted across 8 product teams and 30+ designers.",
    tags: ["Design Systems", "Leadership", "Figma", "Cisco Meraki"],
  },
  {
    href: "/matterhaul",
    img: "/images/mh-card.png",
    alt: "Matterhaul AI-powered quote builder",
    year: "2025",
    title: "AI-driven quote builder for the built world",
    subtitle:
      "Designing the human layer of an AI-powered platform for the distribution industry — helping sales teams quote faster, train easier, and trust the system.",
    tags: ["Product Design", "User Research", "AI / ML", "Matterhaul"],
  },
  {
    href: "/mkigo",
    img: "/images/mkigo-card.png",
    alt: "Simplifying networking for small businesses",
    year: "2019",
    title: "Simplifying networking for small businesses",
    subtitle:
      "Bringing enterprise-grade WiFi management to small business owners who just want it to work — a consumer product first for Cisco Meraki.",
    tags: ["Product Design", "User Research", "iOS, Android", "Cisco Meraki"],
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        id="hero"
        style={{
          padding: "80px 0 96px",
          borderBottom: "0.5px solid var(--color-border)",
        }}
      >
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="grid grid-cols-[1fr_auto] gap-16 items-start max-[768px]:grid-cols-1 max-[768px]:gap-10">
            {/* Left */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] mb-8"
                style={{
                  border: "0.5px solid var(--color-green-border)",
                  background: "var(--color-green-bg)",
                  color: "var(--color-green-text)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "var(--color-green-pulse)" }}
                />
                Available for new opportunities
              </div>

              <h1
                className="font-medium text-ink mb-5"
                style={{ fontSize: "52px", letterSpacing: "-2.8px", lineHeight: "1.05" }}
              >
                Sharon S Kong
              </h1>
              <div
                className="w-10 mb-5"
                style={{ height: "2px", background: "var(--color-accent)" }}
              />
              <p
                className="text-ink-mid mb-10 max-w-[440px]"
                style={{ fontSize: "16px", lineHeight: "1.65" }}
              >
                Product designer. Seoul-raised, SF-based, 10+ years building products.
              </p>
              <Link
                href="/#work"
                className="inline-block px-6 py-[11px] bg-ink text-[13px] font-medium tracking-[-0.1px] transition-colors duration-[120ms] hover:bg-[#2d2c28] active:scale-[0.98]"
                style={{ color: "var(--color-bg)" }}
              >
                View work
              </Link>
            </div>

            {/* Right — meta stack */}
            <div
              className="flex flex-col gap-6 pt-2 min-w-[200px] max-[768px]:flex-row max-[768px]:gap-0 max-[768px]:overflow-x-auto max-[768px]:min-w-0 max-[768px]:pb-1"
              style={{ scrollbarWidth: "none" } as React.CSSProperties}
            >
              {[
                { label: "Currently", value: "Freelance / Open" },
                { label: "Previously", value: <>"UX Design Lead<br />Cisco Meraki"</> },
                { label: "Based in", value: "San Francisco, CA" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="max-[768px]:flex-shrink-0 max-[768px]:pr-7 max-[768px]:border-r-[0.5px] max-[768px]:border-border max-[768px]:mr-7 last:max-[768px]:border-r-0 last:max-[768px]:mr-0 last:max-[768px]:pr-0"
                >
                  <div
                    className="text-ink-ghost mb-[3px]"
                    style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}
                  >
                    {item.label}
                  </div>
                  <div className="text-[13px] text-ink leading-[1.5]">
                    {i === 1 ? (
                      <>
                        UX Design Lead
                        <br />
                        Cisco Meraki
                      </>
                    ) : (
                      item.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WORK ─────────────────────────────────────────────── */}
      <section
        id="work"
        style={{ padding: "80px 0 96px", borderBottom: "0.5px solid var(--color-border)" }}
      >
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="flex items-center gap-5 mb-12 max-[480px]:mb-8">
            <span
              className="text-ink-soft whitespace-nowrap"
              style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}
            >
              Selected work
            </span>
            <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
          </div>

          <div className="flex flex-col gap-4">
            {caseStudies.map((cs) => (
              <Link
                key={cs.href}
                href={cs.href}
                className="grid grid-cols-2 bg-bg-card overflow-hidden group transition-all duration-150 hover:-translate-y-0.5 max-[768px]:grid-cols-1"
                style={{ border: "0.5px solid var(--color-border)" }}
              >
                <div className="bg-bg-warm overflow-hidden relative min-h-[300px] max-[768px]:aspect-video max-[768px]:min-h-0">
                  <img
                    src={cs.img}
                    alt={cs.alt}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div
                  className="flex items-start justify-between gap-8 max-[768px]:p-5 max-[480px]:p-4 max-[480px]:gap-4"
                  style={{ padding: "28px 32px 32px" }}
                >
                  <div className="flex-1">
                    <div
                      className="text-accent mb-2"
                      style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}
                    >
                      {cs.year}
                    </div>
                    <h2
                      className="text-ink mb-2 max-[480px]:text-[18px]"
                      style={{ fontSize: "30px", lineHeight: "1.25", letterSpacing: "-0.8px" }}
                    >
                      {cs.title}
                    </h2>
                    <p
                      className="text-ink-mid mb-5 max-w-[560px] max-[480px]:text-[12px]"
                      style={{ fontSize: "13px", lineHeight: "1.6" }}
                    >
                      {cs.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-3 py-1 rounded-full text-[11px] text-ink-mid"
                          style={{ border: "0.5px solid var(--color-border)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-end pb-1 flex-shrink-0">
                    <span className="text-[18px] text-border-mid transition-all duration-150 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section
        id="about"
        style={{ padding: "80px 0 96px", borderBottom: "0.5px solid var(--color-border)" }}
      >
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="grid grid-cols-2 gap-16 items-start max-[768px]:grid-cols-1 max-[768px]:gap-10">
            <div>
              <div
                className="text-ink-soft"
                style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}
              >
                About
              </div>
              <h3
                className="font-medium text-ink mt-4 mb-5"
                style={{ fontSize: "26px", letterSpacing: "-0.6px", lineHeight: "1.3" }}
              >
                Crafting systemic solutions at the intersection of people, technology, and organizational complexity.
              </h3>
              <p className="text-[14px] text-ink-mid leading-[1.8] mb-4">
                With over a decade in product and experience design, I&apos;ve led design across enterprise SaaS,
                service design, and complex systems — from zero-to-one products to multi-team design language
                programs. My practice sits at the intersection of research, systems thinking, and craft.
              </p>
              <p className="text-[14px] text-ink-mid leading-[1.8]">
                At Cisco Meraki I led a team of designers across the network management platform, helping shape
                the design culture and product direction for a suite used by IT teams at some of the world&apos;s
                largest organizations. Before that, I studied social design at MICA and communication design at
                Carnegie Mellon — both continue to influence how I think about who design is really for.
              </p>
            </div>

            <div className="bg-bg-warm p-9 max-[480px]:p-6">
              <div className="w-[72px] h-[72px] bg-ink flex items-center justify-center mb-5">
                <span className="text-[22px] font-medium" style={{ letterSpacing: "-1px", color: "var(--color-bg)" }}>SK</span>
              </div>
              <div className="font-medium mb-0.5" style={{ fontSize: "15px", letterSpacing: "-0.3px" }}>
                Sharon S Kong
              </div>
              <div className="text-[12px] text-ink-soft mb-8">Staff Product Designer</div>
              <div className="flex flex-col">
                {[
                  { label: "Education", value: <span>MA Social Design, MICA<br />BFA Communication Design, CMU</span> },
                  { label: "Languages", value: <span>English, Korean</span> },
                  { label: "Tools", value: <span>Figma, Claude, Lovable,<br />Linear, Miro, Notion, Jira</span> },
                  { label: "Also into", value: <span>Basket-weaving, tattooing, and free-diving</span> },
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    className="grid gap-4 py-3"
                    style={{
                      gridTemplateColumns: "100px 1fr",
                      borderTop: "0.5px solid var(--color-border)",
                      borderBottom: i === arr.length - 1 ? "0.5px solid var(--color-border)" : undefined,
                    }}
                  >
                    <span
                      className="text-ink-ghost pt-0.5"
                      style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}
                    >
                      {row.label}
                    </span>
                    <span className="text-[12px] text-ink leading-[1.7]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────── */}
      <section id="contact" style={{ padding: "80px 0 96px" }}>
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="flex items-center gap-5 mb-12">
            <span
              className="text-ink-soft whitespace-nowrap"
              style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}
            >
              Get in touch
            </span>
            <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
          </div>
          <div className="grid grid-cols-2 gap-16 items-start max-[768px]:grid-cols-1 max-[768px]:gap-8">
            <p className="text-ink-soft" style={{ fontSize: "13px", lineHeight: "1.6" }}>
              Open to full-time roles, consulting, and collaborations. Best for senior IC, staff, or design
              leadership positions in product, enterprise, or social impact contexts.
            </p>
            <div className="flex flex-col gap-3 pt-11 max-[768px]:pt-0">
              {[
                { href: "https://www.linkedin.com/in/ssjkong/", label: "LinkedIn", url: "linkedin.com/in/ssjkong" },
                { href: RESUME_URL, label: "Resume", url: "PDF download" },
              ].map((pill) => (
                <a
                  key={pill.label}
                  href={pill.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-full text-[13px] text-ink transition-colors duration-[120ms] hover:bg-bg-warm"
                  style={{ border: "0.5px solid var(--color-border)" }}
                >
                  <span>
                    <span className="font-medium">{pill.label}</span>
                    <br />
                    <span className="text-[11px] text-ink-soft">{pill.url}</span>
                  </span>
                  <span className="text-[14px] text-ink-soft">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
