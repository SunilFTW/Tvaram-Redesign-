"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const SmoothScrollContext = createContext<Lenis | null>(null);

/** The active Lenis instance, or `null` when smooth scrolling is reduced/off. */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const easeOutQuart = (time: number) => 1 - Math.pow(1 - time, 4);

function decodeHash(hash: string) {
  const raw = hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function focusWithoutScroll(target: HTMLElement) {
  if (
    !target.hasAttribute("tabindex") &&
    !target.matches("a[href], button, input, select, textarea, summary")
  ) {
    target.setAttribute("tabindex", "-1");
    target.addEventListener(
      "blur",
      () => target.removeAttribute("tabindex"),
      { once: true },
    );
  }
  target.focus({ preventScroll: true });
}

/**
 * Lenis-powered smooth wheel scrolling with restrained defaults:
 * - only the wheel is smoothed; touch scrolling stays native (`syncTouch: false`)
 * - disabled completely when the visitor prefers reduced motion
 * - in-page hash links scroll smoothly below the sticky header (via
 *   `scroll-padding-top`), update the URL and move keyboard focus to the target
 * - the global `.skipLink` keeps its native, instant focus behavior
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;

    const sync = () => {
      if (media.matches) {
        instance?.destroy();
        instance = null;
        setLenis(null);
        return;
      }

      if (!instance) {
        instance = new Lenis({
          autoRaf: true,
          lerp: 0.09,
          smoothWheel: true,
          syncTouch: false,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
        });
        setLenis(instance);
      }
    };

    sync();
    media.addEventListener("change", sync);

    return () => {
      media.removeEventListener("change", sync);
      instance?.destroy();
      instance = null;
    };
  }, []);

  // Let Next.js's own scroll restoration win after a route change and stop any
  // leftover smoothing from the previous page.
  useEffect(() => {
    if (!lenis) return;
    lenis.resize();
    lenis.reset();
  }, [lenis, pathname]);

  useEffect(() => {
    if (!lenis) return;

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const element = event.target instanceof Element ? event.target : null;
      const anchor = element?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      // Skip links should jump and focus `main` immediately for keyboard users.
      if (anchor.classList.contains("skipLink")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search ||
        !url.hash ||
        url.hash === "#"
      ) {
        return;
      }

      const target = document.getElementById(decodeHash(url.hash));
      if (!target) return;

      event.preventDefault();

      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl !== currentUrl) {
        window.history.pushState(null, "", nextUrl);
      }

      lenis.scrollTo(target, {
        duration: 0.85,
        easing: easeOutQuart,
        onComplete: () => focusWithoutScroll(target),
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return (
    <SmoothScrollContext.Provider value={lenis}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
