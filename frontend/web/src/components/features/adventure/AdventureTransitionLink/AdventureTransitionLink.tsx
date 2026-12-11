"use client";

import { STRINGS } from "@linguaflow/shared-core";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import { createRoot } from "react-dom/client";
import styles from "./AdventureTransitionLink.module.css";

export function AdventureTransitionLink({
  children,
  className,
  href,
  langCode,
  subtitle,
  title,
}: {
  children: ReactNode;
  className?: string;
  href: string;
  langCode?: string;
  subtitle?: string;
  title?: string;
}) {
  const router = useRouter();
  const timers = useRef<number[]>([]);
  const activeOverlay = useRef<{ el: HTMLDivElement; root: ReturnType<typeof createRoot> } | null>(null);

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    activeOverlay.current?.root.unmount();
    activeOverlay.current?.el.remove();

    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    activeOverlay.current = { el, root };
    root.render(<TransitionOverlay langCode={langCode} subtitle={subtitle} title={title} />);

    timers.current.push(window.setTimeout(() => router.push(href), 550));
    timers.current.push(window.setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 300ms ease-out";
      timers.current.push(window.setTimeout(() => {
        root.unmount();
        el.remove();
        if (activeOverlay.current?.el === el) activeOverlay.current = null;
      }, 300));
    }, 950));
  }

  return (
    <a className={className} href={href} onClick={navigate}>
      {children}
    </a>
  );
}

function TransitionOverlay({
  langCode,
  subtitle,
  title,
}: {
  langCode?: string;
  subtitle?: string;
  title?: string;
}) {
  return (
    <div className={styles.overlay} aria-live="polite">
      <div className={styles.content}>
        {langCode ? (
          <img
            alt={langCode}
            className={styles.flag}
            src={`https://flagcdn.com/w80/${getFlagIso(langCode)}.png`}
            srcSet={`https://flagcdn.com/w160/${getFlagIso(langCode)}.png 2x`}
          />
        ) : null}
        <div className={styles.mark} />
        <p>{title ?? STRINGS.adventure.title}</p>
        <span>{subtitle ?? STRINGS.adventure.loading}</span>
      </div>
    </div>
  );
}

function getFlagIso(langCode: string) {
  const map: Record<string, string> = {
    IT: "it",
    DE: "de",
    EN: "us",
    ES: "es",
    FR: "fr",
    JA: "jp",
    PT: "br",
    ZH: "cn",
  };
  return map[langCode.toUpperCase()] ?? langCode.toLowerCase().slice(0, 2);
}
