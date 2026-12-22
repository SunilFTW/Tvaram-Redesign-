"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, Close, Menu } from "@/components/ui/icons";
import { products } from "@/lib/products";
import { navigation } from "@/lib/navigation";
import { Logo } from "./logo";
import { useSmoothScroll } from "./smooth-scroll";
import styles from "./header.module.css";

function isSectionActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const lenis = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const productsItemRef = useRef<HTMLLIElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!productsOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!productsItemRef.current?.contains(event.target as Node)) {
        setProductsOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        productsButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [productsOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const panel = mobilePanelRef.current;
    if (!panel) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

    // Focus the panel itself (tabIndex -1) so opening by pointer does not
    // leave a heavy focus ring on the first link; Tab moves into the links.
    panel.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        // While `body` is scroll-locked, focusing an element in the sticky
        // header without this option makes Chromium scroll the page back up.
        mobileToggleRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPopState = () => setMobileOpen(false);

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [mobileOpen]);

  // Pause Lenis while the mobile menu is open; it would otherwise capture
  // wheel/touch gestures and continue scrolling the page behind the dialog.
  useEffect(() => {
    if (!mobileOpen || !lenis) return;
    lenis.stop();
    return () => lenis.start();
  }, [mobileOpen, lenis]);

  const closeMobile = () => setMobileOpen(false);
  const closeProducts = () => setProductsOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Tvaram — home" onClick={closeProducts}>
          <Logo />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {navigation.map((item) =>
              "hasMenu" in item && item.hasMenu ? (
                <li
                  key={item.label}
                  className={styles.navItem}
                  ref={productsItemRef}
                >
                  <button
                    ref={productsButtonRef}
                    type="button"
                    className={`${styles.navLink} ${styles.navButton} ${
                      productsOpen || isSectionActive(pathname, item.href)
                        ? styles.navLinkActive
                        : ""
                    }`}
                    aria-expanded={productsOpen}
                    aria-controls="products-menu"
                    onClick={() => setProductsOpen((open) => !open)}
                  >
                    {item.label}
                    <ChevronDown
                      className={`${styles.chevron} ${
                        productsOpen ? styles.chevronOpen : ""
                      }`}
                    />
                  </button>

                  {productsOpen ? (
                    <div id="products-menu" className={styles.dropdown}>
                      <div className={styles.dropdownHeader}>
                        <span className="eyebrow">The portfolio</span>
                        <span className={styles.dropdownCount}>06 products</span>
                      </div>
                      <ul className={styles.dropdownGrid}>
                        {products.map((product) => (
                          <li key={product.slug}>
                            <Link
                              href={`/products/${product.slug}`}
                              className={styles.dropdownItem}
                              onClick={() => setProductsOpen(false)}
                            >
                              <span className={styles.dropdownIndex}>
                                {product.index}
                              </span>
                              <span className={styles.dropdownText}>
                                <span className={styles.dropdownName}>
                                  {product.name}
                                </span>
                                <span className={styles.dropdownCategory}>
                                  {product.category}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className={styles.dropdownFooter}>
                        <Link
                          href="/products"
                          className={styles.dropdownAll}
                          onClick={() => setProductsOpen(false)}
                        >
                          View all products
                          <ArrowRight size={14} />
                        </Link>
                        <span className={styles.dropdownNote}>
                          2 available · 4 in development
                        </span>
                      </div>
                    </div>
                  ) : null}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${
                      isSectionActive(pathname, item.href)
                        ? styles.navLinkActive
                        : ""
                    }`}
                    onClick={closeProducts}
                    aria-current={
                      pathname === item.href
                        ? "page"
                        : isSectionActive(pathname, item.href)
                          ? "true"
                          : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button href="/contact" className={styles.headerCta} withArrow onClick={closeProducts}>
            Talk to us
          </Button>
          <button
            ref={mobileToggleRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobileOpen((open) => !open);
              setProductsOpen(false);
            }}
          >
            {mobileOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <span
        ref={progressRef}
        className={styles.progress}
        aria-hidden="true"
      />

      {mobileOpen ? (
        <div
          id="mobile-menu"
          ref={mobilePanelRef}
          className={styles.mobilePanel}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          tabIndex={-1}
          data-lenis-prevent=""
        >
          <nav aria-label="Mobile" className={styles.mobileNav}>
            <ul className={styles.mobileList}>
              <li>
                <Link href="/products" className={styles.mobileLink} onClick={closeMobile}>
                  Products
                </Link>
              </li>
              {navigation
                .filter((item) => !("hasMenu" in item && item.hasMenu))
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.mobileLink}
                      onClick={closeMobile}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>

            <details className={styles.mobileDetails}>
              <summary className={styles.mobileSummary}>
                All products
                <ChevronDown className={styles.mobileChevron} />
              </summary>
              <ul className={styles.mobileProducts}>
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className={styles.mobileProduct}
                      onClick={closeMobile}
                    >
                      <span className={styles.mobileProductIndex}>
                        {product.index}
                      </span>
                      <span>
                        <span className={styles.mobileProductName}>
                          {product.name}
                        </span>
                        <span className={styles.mobileProductCategory}>
                          {product.category}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </nav>

          <div className={styles.mobileFooter}>
            <Button
              href="/contact"
              size="lg"
              variant="primary"
              withArrow
              onClick={closeMobile}
            >
              Talk to us
            </Button>
            <p className={styles.mobileNote}>
              hello@tvaram.com
              <br />
              Bengaluru, India
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
