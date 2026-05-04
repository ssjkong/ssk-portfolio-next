import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Sharon S Kong",
};

const RESUME_URL =
  "https://drive.google.com/file/d/1dvqH6lYQ_7dv0gXbxHfcCXoRDAYuYDX6/view?usp=sharing";

const experience = [
  {
    period: "2022 — Present",
    role: "Freelance Product Designer",
    company: "Independent",
    companyHref: undefined,
    desc: "End-to-end product strategy, UX/UI design, and design systems for startups and growing teams. Helping turn complex problems into intuitive experiences that drive measurable impact.",
    location: "San Francisco",
  },
  {
    period: "2021 — 2022",
    role: "UX Design Lead",
    company: "Cisco Meraki",
    companyHref: "https://meraki.cisco.com/",
    desc: "Led design for the network management platform from Seoul, managing a cross-timezone team and driving product strategy for enterprise IT tools.",
    location: "Seoul",
  },
  {
    period: "2019 — 2021",
    role: "UX Design Manager",
    company: "Cisco Meraki",
    companyHref: "https://meraki.cisco.com/",
    desc: "Managed a team of 4–6 designers, built design operations processes, and partnered with product and engineering leadership to shape strategy and grow a design culture.",
    location: "San Francisco",
  },
  {
    period: "2017 — 2019",
    role: "Senior UX Designer",
    company: "Cisco Meraki",
    companyHref: "https://meraki.cisco.com/",
    desc: "Designed enterprise networking software and led UX for Meraki Go — a consumer mobile app for small business owners new to networking.",
    location: "San Francisco",
  },
  {
    period: "2015 — 2017",
    role: "UX Designer",
    company: "Tomorrow Partners",
    companyHref: "https://tomorrowpartners.com/home/",
    desc: "Research-driven design strategy across brand, product, and service design. Led user research, journey mapping, and UX for a range of clients.",
    location: "San Francisco",
  },
  {
    period: "2014 — 2015",
    role: "Design Lead",
    company: "emocha Mobile Health",
    companyHref: "https://www.scene.health/",
    desc: "Founding design hire. Built UX for a mobile health platform, managed product development and client relationships, and shaped the company's brand and visual identity.",
    location: "Baltimore",
  },
];

const skills = [
  {
    heading: "Strategy + Leadership",
    items: [
      "Design systems architecture",
      "Cross-functional strategy",
      "Stakeholder management",
      "Mentorship",
      "Design ops",
      "Design advocacy",
    ],
  },
  {
    heading: "Product Design",
    items: [
      "Information architecture",
      "Content strategy",
      "UI/UX",
      "Design sprints",
      "User research",
      "Service blueprints",
      "Prompt-to-prototype workflows",
    ],
  },
  {
    heading: "Software + Technical",
    items: [
      "Figma",
      "Claude",
      "Adobe Suite",
      "Lovable",
      "HTML / CSS / React",
      "Notion, Linear, Atlassian",
    ],
  },
];

export default function About() {
  return (
    <>
      <Nav />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section id="hero" style={{ borderBottom: "0.5px solid var(--color-border)" }}>
        <div className="max-w-[1080px] mx-auto" style={{ padding: "56px 36px" }}>
          <div className="grid grid-cols-2 gap-10 items-stretch max-[768px]:grid-cols-1 max-[768px]:gap-8">
            {/* Left */}
            <div className="flex flex-col justify-start">
              <h1
                className="font-medium text-ink mb-2"
                style={{ fontSize: "52px", letterSpacing: "-2.8px", lineHeight: "1.05" }}
              >
                Sharon S Kong
              </h1>
              <p className="text-[14px] text-ink-soft mb-6">Product Designer</p>
              <div style={{ width: "40px", height: "1.5px", background: "var(--color-accent)", marginBottom: "24px" }} />
              <p
                className="font-medium text-ink max-w-[480px] mb-5"
                style={{ fontSize: "18px", lineHeight: "1.3", letterSpacing: "-0.3px" }}
              >
                I&apos;m a product designer with a background in social design, health tech, and enterprise software.
              </p>
              <p className="text-[14px] text-ink-mid leading-[1.8] max-w-[480px] mb-3.5">
                I grew up in Seoul, left to study{" "}
                <a
                  href="https://www.design.cmu.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors duration-[120ms] hover:text-accent"
                  style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}
                >
                  Communication Design at Carnegie Mellon
                </a>
                , and kept going until I had a Master&apos;s in{" "}
                <a
                  href="https://www.mica.edu/academics/graduate-programs/social-design-ma/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors duration-[120ms] hover:text-accent"
                  style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}
                >
                  Social Design from MICA
                </a>
                .
              </p>
              <p className="text-[14px] text-ink-mid leading-[1.8] max-w-[480px] mb-3.5">
                I co-founded and led design at{" "}
                <a href="https://www.scene.health/" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>emocha Mobile Health</a>
                , did research and strategy at{" "}
                <a href="https://tomorrowpartners.com/home/" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>Tomorrow Partners</a>
                , then spent five years at{" "}
                <a href="https://meraki.cisco.com/" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>Cisco Meraki</a>
                {" "}helping grow a design team from 3 people to 30+. After that, I took some time to travel, live abroad, and work on my own terms — which reminded me why I got into this work in the first place. I like people, and I like making things that work better for them. Now I&apos;m back in the Bay Area doing exactly that.
              </p>
              <p className="text-[14px] text-ink-mid leading-[1.8] max-w-[480px]">
                I also have a habit of picking up creative hobbies the way some people collect houseplants. Current and former obsessions include{" "}
                <a href="https://www.instagram.com/tattooist_delta/" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>tattooing</a>
                ,{" "}
                <a href="https://www.sskdesign.org/shorts" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>motion graphics</a>
                , and{" "}
                <a href="https://bsky.app/profile/sproutsky.bsky.social" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent transition-colors duration-[120ms]" style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}>basket weaving</a>
                .
              </p>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-7 text-[12px] font-medium tracking-[0.5px] uppercase bg-ink px-[22px] py-[10px] w-fit transition-colors duration-[120ms] hover:bg-[#2d2c28] active:scale-[0.98]" style={{ color: "var(--color-bg)" }}
              >
                Download résumé →
              </a>
            </div>

            {/* Right — photo */}
            <div
              className="relative flex items-center justify-center overflow-hidden min-h-[360px] max-[768px]:h-[280px] max-[480px]:h-[220px]"
              style={{ background: "var(--color-bg-warm)", border: "0.5px solid var(--color-border)" }}
            >
              <img
                src="/images/abt-sk1.jpg"
                alt="Sharon S Kong"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SITE NOTE ────────────────────────────────────────── */}
      <section id="site-note" style={{ borderBottom: "0.5px solid var(--color-border)" }}>
        <div
          className="max-w-[1080px] mx-auto flex items-center justify-between gap-6 max-[480px]:flex-col max-[480px]:items-start"
          style={{ padding: "20px 36px" }}
        >
          <span className="text-[13px] text-ink-soft">
            I rebuilt this site using Next.js, Tailwind CSS, Claude Code, GitHub, and Vercel.
          </span>
          <a
            href="mailto:ssj.kong+portfolio@gmail.com?subject=How did you build your portfolio?"
            className="inline-block text-[12px] font-medium tracking-[0.5px] uppercase bg-ink px-[22px] py-[10px] w-fit transition-colors duration-[120ms] hover:bg-[#2d2c28] active:scale-[0.98]" style={{ color: "var(--color-bg)" }}
          >
            Ask me how →
          </a>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────── */}
      <section id="experience" style={{ padding: "80px 0 96px", borderBottom: "0.5px solid var(--color-border)" }}>
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="flex items-center gap-5 mb-12">
            <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Experience</span>
            <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
          </div>
          <div className="flex flex-col">
            {experience.map((exp) => (
              <div
                key={exp.period + exp.role}
                className="grid gap-8 py-7 items-start max-[768px]:grid-cols-1 max-[768px]:gap-2"
                style={{
                  gridTemplateColumns: "180px 1fr auto",
                  borderBottom: "0.5px solid var(--color-border)",
                  ...(experience.indexOf(exp) === 0 ? { borderTop: "0.5px solid var(--color-border)" } : {}),
                }}
              >
                <span className="text-[12px] text-ink-ghost pt-0.5">{exp.period}</span>
                <div>
                  <div className="font-medium text-ink mb-0.5" style={{ fontSize: "14px", letterSpacing: "-0.3px" }}>{exp.role}</div>
                  <div className="text-[13px] text-ink-mid mb-2.5">
                    {exp.companyHref ? (
                      <a
                        href={exp.companyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ink transition-colors duration-[120ms]"
                        style={{ borderBottom: "0.5px solid var(--color-border-mid)" }}
                      >
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                  </div>
                  <p className="text-[13px] text-ink-soft leading-[1.7] max-w-[520px]">{exp.desc}</p>
                </div>
                <span
                  className="inline-block px-2.5 py-[3px] rounded-full text-[10px] text-ink-soft whitespace-nowrap mt-0.5 max-[768px]:mt-2"
                  style={{ border: "0.5px solid var(--color-border)" }}
                >
                  {exp.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────── */}
      <section id="skills" style={{ padding: "80px 0 96px", borderBottom: "0.5px solid var(--color-border)" }}>
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="flex items-center gap-5 mb-12">
            <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Skills</span>
            <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
          </div>
          <div className="grid grid-cols-3 gap-0 max-[768px]:grid-cols-1 max-[768px]:gap-8">
            {skills.map((col, i) => (
              <div
                key={col.heading}
                className="max-[768px]:border-r-0 max-[768px]:border-b max-[768px]:border-border max-[768px]:pb-8 last:max-[768px]:border-b-0 last:max-[768px]:pb-0"
                style={{
                  paddingRight: i < skills.length - 1 ? "40px" : 0,
                  borderRight: i < skills.length - 1 ? "0.5px solid var(--color-border)" : "none",
                  marginRight: i < skills.length - 1 ? "40px" : 0,
                }}
              >
                <div
                  className="text-ink-soft mb-5"
                  style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}
                >
                  {col.heading}
                </div>
                <div className="flex flex-col gap-2.5">
                  {col.items.map((item) => (
                    <span key={item} className="text-[13px] text-ink-mid flex items-center gap-2.5">
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: "var(--color-border-mid)" }}
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ────────────────────────────────────────── */}
      <section id="education" style={{ padding: "80px 0 96px", borderBottom: "0.5px solid var(--color-border)" }}>
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="flex items-center gap-5 mb-12">
            <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>Education</span>
            <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
          </div>
          <div className="flex flex-col">
            {[
              { period: "2012 — 2013", degree: "MA, Social Design", school: "Maryland Institute College of Art (MICA)" },
              { period: "2008 — 2012", degree: "BFA, Communication Design", school: "Carnegie Mellon University" },
            ].map((edu, i, arr) => (
              <div
                key={edu.degree}
                className="grid gap-8 py-6 items-start max-[768px]:grid-cols-1 max-[768px]:gap-1.5"
                style={{
                  gridTemplateColumns: "180px 1fr",
                  borderBottom: "0.5px solid var(--color-border)",
                  ...(i === 0 ? { borderTop: "0.5px solid var(--color-border)" } : {}),
                }}
              >
                <span className="text-[12px] text-ink-ghost pt-0.5">{edu.period}</span>
                <div>
                  <div className="font-medium text-ink mb-0.5" style={{ fontSize: "14px", letterSpacing: "-0.3px" }}>{edu.degree}</div>
                  <div className="text-[13px] text-ink-mid">{edu.school}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACTS ────────────────────────────────────────────── */}
      <section id="facts" style={{ padding: "80px 0 96px" }}>
        <div className="max-w-[1080px] mx-auto px-12 max-[768px]:px-6 max-[480px]:px-4">
          <div className="flex items-center gap-5 mb-12">
            <span className="text-ink-soft whitespace-nowrap" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase" }}>More</span>
            <hr className="flex-1 border-none" style={{ borderTop: "0.5px solid var(--color-border)" }} />
          </div>
          <div className="grid grid-cols-4 gap-0 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">
            {[
              { label: "Based in", value: "San Francisco, CA" },
              { label: "Languages", value: "English, Korean" },
              { label: "Tools", value: <span>Figma, Claude, Lovable,<br />Linear, Miro, Notion, Jira</span> },
              { label: "Also into", value: "Tattooing, motion graphics, and basket weaving" },
            ].map((fact, i, arr) => (
              <div
                key={fact.label}
                className="py-6 max-[768px]:border-r-0 max-[768px]:border-b-[0.5px] max-[768px]:border-border last:max-[768px]:border-b-0"
                style={{
                  paddingRight: i < arr.length - 1 ? "24px" : 0,
                  borderRight: i < arr.length - 1 ? "0.5px solid var(--color-border)" : "none",
                  marginRight: i < arr.length - 1 ? "24px" : 0,
                }}
              >
                <div
                  className="text-ink-ghost mb-2.5"
                  style={{ fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}
                >
                  {fact.label}
                </div>
                <div className="text-[13px] text-ink leading-[1.7]">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
