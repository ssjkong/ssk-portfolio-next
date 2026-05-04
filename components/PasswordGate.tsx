"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SESSION_KEY = "cs-auth";
const PASSWORD = "kongdesign";

export default function PasswordGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [auth, setAuth] = useState<boolean | null>(null);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setAuth(sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);

  if (auth === null) {
    return <div className="min-h-screen bg-bg" />;
  }

  if (auth) {
    return <>{children}</>;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuth(true);
    } else {
      setError(true);
      setInput("");
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <div
        className="flex items-center flex-shrink-0"
        style={{
          height: "56px",
          padding: "0 48px",
          borderBottom: "0.5px solid var(--color-border)",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.2px]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
          Sharon S Kong
        </Link>
      </div>

      {/* Centered gate */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div style={{ width: "100%", maxWidth: "360px" }}>
          <div
            className="text-ink-soft mb-2"
            style={{
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            Password required
          </div>
          <h1
            className="text-ink mb-2"
            style={{
              fontSize: "22px",
              fontWeight: 500,
              letterSpacing: "-0.4px",
            }}
          >
            This case study is protected
          </h1>
          <p
            className="text-ink-mid mb-8"
            style={{ fontSize: "13px", lineHeight: "1.6" }}
          >
            Enter the password to view this work.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="password"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError(false);
              }}
              placeholder="Password"
              autoFocus
              className="w-full px-4 py-3 text-[13px] bg-transparent outline-none"
              style={{
                border: `0.5px solid ${
                  error
                    ? "var(--color-accent)"
                    : "var(--color-border-mid)"
                }`,
                color: "var(--color-ink)",
              }}
            />
            {error && (
              <p className="text-accent" style={{ fontSize: "12px" }}>
                Incorrect password — try again.
              </p>
            )}
            <button
              type="submit"
              className="px-6 py-[11px] text-[13px] font-medium tracking-[-0.1px] transition-colors duration-[120ms] hover:bg-[#2d2c28]"
              style={{
                background: "var(--color-ink)",
                color: "var(--color-bg)",
              }}
            >
              Continue →
            </button>
          </form>

          <div
            className="mt-8 pt-4"
            style={{ borderTop: "0.5px solid var(--color-border)" }}
          >
            <Link
              href="/"
              className="text-[12px] text-ink-soft hover:text-ink transition-colors duration-[120ms]"
            >
              ← Back to work
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
