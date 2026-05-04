"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

type LightboxState = { src: string; alt: string } | null;
type LightboxContextType = { open: (src: string, alt?: string) => void };

const LightboxContext = createContext<LightboxContextType>({ open: () => {} });

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LightboxState>(null);

  const close = useCallback(() => {
    setState(null);
    document.body.style.overflow = "";
  }, []);

  const open = useCallback((src: string, alt = "") => {
    setState({ src, alt });
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (!state) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [state, close]);

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {state && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-6"
          style={{ background: "rgba(26,25,22,0.92)" }}
          onClick={close}
        >
          <button
            onClick={close}
            aria-label="Close"
            className="fixed top-5 right-6 w-9 h-9 flex items-center justify-center bg-transparent text-lg leading-none cursor-pointer transition-colors duration-[120ms]"
            style={{
              border: "0.5px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.7)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,255,255,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(255,255,255,0.7)";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,255,255,0.2)";
            }}
          >
            ✕
          </button>
          <img
            src={state.src}
            alt={state.alt}
            className="max-w-full max-h-full object-contain block"
            style={{ boxShadow: "0 8px 48px rgba(0,0,0,0.4)" }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  return useContext(LightboxContext);
}
