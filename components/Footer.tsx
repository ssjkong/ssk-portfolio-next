export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between"
      style={{
        borderTop: "0.5px solid var(--color-border)",
        padding: "24px 48px",
      }}
    >
      <span className="text-[12px] text-ink-ghost">© 2026 Sharon S Kong</span>
      <span className="text-[12px] text-ink-ghost">San Francisco, CA</span>
    </footer>
  );
}
