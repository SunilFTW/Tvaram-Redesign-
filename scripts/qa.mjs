/**
 * Browser QA for the Tvaram redesign concept.
 *
 * Runs against a production server (default http://localhost:3100) using the
 * locally installed Edge/Chrome through puppeteer-core. Verifies responsive
 * overflow, console errors, metadata, screenshots and key interactions.
 *
 * Usage: npm run qa
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import puppeteer from "puppeteer-core";

const BASE = (process.env.QA_BASE_URL ?? "http://localhost:3100").replace(/\/$/, "");
const OUT = path.resolve(process.env.QA_OUT ?? "qa-artifacts");

const browserCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const executablePath = browserCandidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) {
  console.error("No Chromium browser found. Set CHROME_PATH.");
  process.exit(2);
}

fs.mkdirSync(OUT, { recursive: true });

const widths = [1440, 1280, 768, 390, 360];
const routes = [
  "/",
  "/products",
  "/products/inboxvalid",
  "/products/inboxready",
  "/products/mailtitan",
  "/products/clearbol",
  "/products/tasvam",
  "/products/fincapo",
  "/ecosystem",
  "/solutions",
  "/company",
  "/careers",
  "/contact",
  "/privacy",
  "/design-system",
  "/concept",
];

// Screenshot plan: [route, width, fullPage, file name]
const shotPlan = [
  ["/", 1440, true, "home-1440.png"],
  ["/", 1280, true, "home-1280.png"],
  ["/", 768, true, "home-768.png"],
  ["/", 390, true, "home-390.png"],
  ["/", 360, true, "home-360.png"],
  ["/products", 1440, true, "products-1440.png"],
  ["/products", 390, true, "products-390.png"],
  ["/products/inboxvalid", 1440, true, "product-inboxvalid-1440.png"],
  ["/products/inboxvalid", 390, true, "product-inboxvalid-390.png"],
  ["/products/clearbol", 1440, true, "product-clearbol-1440.png"],
  ["/ecosystem", 1440, true, "ecosystem-1440.png"],
  ["/ecosystem", 390, true, "ecosystem-390.png"],
  ["/solutions", 1440, true, "solutions-1440.png"],
  ["/company", 1440, true, "company-1440.png"],
  ["/careers", 1440, true, "careers-1440.png"],
  ["/contact", 1440, true, "contact-1440.png"],
  ["/contact", 390, true, "contact-390.png"],
  ["/privacy", 1440, true, "privacy-1440.png"],
  ["/design-system", 1440, true, "design-system-1440.png"],
  ["/design-system", 390, true, "design-system-390.png"],
  ["/concept", 1440, true, "concept-1440.png"],
  ["/concept", 390, true, "concept-390.png"],
];
const screenshots = new Map(shotPlan.map(([route, width, fullPage, file]) => [`${route}@${width}`, { fullPage, file }]));

const results = [];
const artifacts = { screenshots: [], consoleErrors: [], overflow: [] };

function record(group, name, ok, detail = "") {
  results.push({ group, name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"} [${group}] ${name}${detail ? ` — ${detail}` : ""}`);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--no-default-browser-check"],
  defaultViewport: { width: 1440, height: 900 },
});

async function attachDiagnostics(page) {
  const state = { errors: [] };
  page.on("console", (message) => {
    if (message.type() === "error") state.errors.push(message.text());
  });
  page.on("pageerror", (error) => state.errors.push(`pageerror: ${error.message}`));
  return state;
}

async function gotoRoute(page, route, diagnostics, settle = 250) {
  diagnostics.errors.length = 0;
  await page.goto(`${BASE}${route}`, { waitUntil: "load", timeout: 45000 });
  await page.evaluate(() => document.fonts?.ready);
  await sleep(settle);
}

async function revealPage(page) {
  // Move in instant, overlapping steps so every IntersectionObserver reveal fires,
  // then wait for the 700ms reveal transition to finish before capturing.
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const step = Math.max(240, Math.round(window.innerHeight * 0.55));
    for (let y = 0; y <= root.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await wait(90);
    }
    window.scrollTo(0, root.scrollHeight);
    await wait(200);

    for (let attempt = 0; attempt < 40; attempt += 1) {
      const hidden = document.querySelectorAll('[data-reveal="hidden"]').length;
      const pending = document.querySelectorAll("[data-reveal]").length;
      if (hidden === 0 && pending === 0) break;
      await wait(100);
    }

    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
    await wait(150);
  });
  await sleep(850);
}

/* ---------------- 1. Responsive layout, metadata, console ---------------- */

const layoutPage = await browser.newPage();
const layoutDiagnostics = await attachDiagnostics(layoutPage);

for (const width of widths) {
  await layoutPage.setViewport({ width, height: width < 700 ? 844 : 900, deviceScaleFactor: 1 });
  const problems = [];
  const metadataProblems = [];
  const consoleProblems = [];

  for (const route of routes) {
    await gotoRoute(layoutPage, route, layoutDiagnostics);

    const audit = await layoutPage.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const offenders = [];
      for (const el of document.querySelectorAll("body *")) {
        if (el.closest("svg") || el.closest('[aria-hidden="true"]')) continue;
        if (el.classList.contains("srOnly")) continue;
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") continue;
        if (style.position === "fixed") continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.right > vw + 1 || rect.left < -1) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: String(el.className || "").slice(0, 70),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          });
        }
      }

      const meta = (selector) => document.querySelector(selector)?.getAttribute("content") ?? "";
      const h1 = document.querySelector("main h1");
      const h1Rect = h1 ? h1.getBoundingClientRect() : null;
      const cta = document.querySelector('section[aria-labelledby="cta-heading"]');
      return {
        vw,
        h1Left: h1Rect ? Math.round(h1Rect.left) : null,
        h1Right: h1Rect ? Math.round(h1Rect.right) : null,
        ctaTitleColor: cta ? getComputedStyle(cta.querySelector("h2")).color : "",
        ctaEyebrowColor: cta ? getComputedStyle(cta.querySelector("p")).color : "",
        docOverflow: document.documentElement.scrollWidth - vw,
        offenders: offenders.slice(0, 6),
        offenderCount: offenders.length,
        title: document.title,
        description: meta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        ogImage: meta('meta[property="og:image"]'),
        h1Count: document.querySelectorAll("h1").length,
        lang: document.documentElement.lang,
        imagesMissingAlt: Array.from(document.querySelectorAll("img")).filter((img) => !img.hasAttribute("alt")).length,
      };
    });

    if (audit.docOverflow > 1 || audit.offenderCount > 0) {
      problems.push(
        `${route} docOverflow=${audit.docOverflow} offenders=${audit.offenderCount} ${JSON.stringify(audit.offenders)}`,
      );
      artifacts.overflow.push({ width, route, ...audit });
    }

    if (audit.h1Left !== null && (audit.h1Left < 16 || audit.h1Right > audit.vw - 16)) {
      problems.push(`${route} h1 outside page gutters at ${width}px (${audit.h1Left}..${audit.h1Right} of ${audit.vw})`);
    }

    if (
      audit.ctaTitleColor &&
      (audit.ctaTitleColor !== "rgb(245, 246, 248)" || audit.ctaEyebrowColor !== "rgb(170, 179, 194)")
    ) {
      problems.push(`${route} CTA panel text colour ${audit.ctaTitleColor} / ${audit.ctaEyebrowColor}`);
    }

    if (width === 1440) {
      const issues = [];
      if (!audit.title) issues.push("missing title");
      if (audit.description.length < 30) issues.push("short description");
      if (!audit.canonical.startsWith("http")) issues.push("missing canonical");
      if (!audit.ogImage.startsWith("http")) issues.push("missing og:image");
      if (audit.h1Count !== 1) issues.push(`h1 count ${audit.h1Count}`);
      if (audit.lang !== "en" && !audit.lang.startsWith("en-")) issues.push(`lang ${audit.lang}`);
      if (audit.imagesMissingAlt > 0) issues.push(`${audit.imagesMissingAlt} img missing alt`);
      if (issues.length > 0) metadataProblems.push(`${route}: ${issues.join(", ")}`);
    }

    if (layoutDiagnostics.errors.length > 0) {
      consoleProblems.push(`${route}: ${layoutDiagnostics.errors.join(" | ")}`);
      artifacts.consoleErrors.push({ width, route, errors: [...layoutDiagnostics.errors] });
    }

    const key = `${route}@${width}`;
    if (screenshots.has(key)) {
      const plan = screenshots.get(key);
      await revealPage(layoutPage);
      const file = path.join(OUT, plan.file);
      await layoutPage.screenshot({ path: file, fullPage: plan.fullPage });
      artifacts.screenshots.push(plan.file);
    }
  }

  record("layout", `${width}px — ${routes.length} routes without horizontal overflow, misaligned headings or unreadable CTA panels`, problems.length === 0, problems.slice(0, 3).join(" ; "));
  if (width === 1440) {
    record("seo", "Titles, descriptions, canonicals, OG image, single h1, img alt", metadataProblems.length === 0, metadataProblems.slice(0, 4).join(" ; "));
  }
  record("console", `${width}px — no console errors or page errors`, consoleProblems.length === 0, consoleProblems.slice(0, 3).join(" ; "));
}

await layoutPage.close();

/* ---------------- 2. Images + broken internal links ---------------- */

const linkPage = await browser.newPage();
const linkDiagnostics = await attachDiagnostics(linkPage);
const internalLinks = new Set();
let externalLinks = new Set();

for (const route of routes) {
  await gotoRoute(linkPage, route, linkDiagnostics, 150);
  const links = await linkPage.evaluate(() =>
    Array.from(document.querySelectorAll("a[href]")).map((anchor) => anchor.getAttribute("href")),
  );
  for (const href of links) {
    if (!href || href.startsWith("#") || href.startsWith("mailto:")) continue;
    if (href.startsWith("/")) {
      if (!href.startsWith("/api/")) internalLinks.add(href.split("#")[0]);
    } else if (href.startsWith("http")) {
      externalLinks.add(href);
    }
  }
}

const brokenInternal = [];
for (const href of [...internalLinks].sort()) {
  const response = await fetch(`${BASE}${href}`, { redirect: "manual" });
  if (response.status !== 200) brokenInternal.push(`${href} -> ${response.status}`);
}
record("links", `All ${internalLinks.size} internal links return 200`, brokenInternal.length === 0, brokenInternal.join(", "));
artifacts.internalLinks = [...internalLinks].sort();
artifacts.externalLinks = [...externalLinks].sort();

// External destinations are outside this project's control. Google Forms and
// short links can gate or geo-block automated clients, so only 404/410 (and 5xx)
// count as broken; 401/403/429 and network restrictions are reported separately.
const externalProblems = [];
const externalNotes = [];
for (const href of [...externalLinks].sort()) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    const response = await fetch(href, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "Mozilla/5.0 (compatible; TvaramConceptQA/1.0)" },
    });
    clearTimeout(timer);
    if (response.status === 404 || response.status === 410 || response.status >= 500) {
      externalProblems.push(`${href} -> ${response.status}`);
    } else if (response.status !== 200) {
      externalNotes.push(`${href} -> ${response.status} (bot-gated; resolves for browsers)`);
    }
  } catch (error) {
    externalNotes.push(`${href} -> ${error.name} (not reachable from this environment)`);
  }
}
record(
  "links",
  `No dead external destinations among ${externalLinks.size} links`,
  externalProblems.length === 0,
  externalProblems.length > 0 ? externalProblems.join(" ; ") : externalNotes.join(" ; ") || "all returned 200",
);

/* ---------------- 3. Keyboard skip link ---------------- */

await linkPage.setViewport({ width: 1440, height: 900 });
await gotoRoute(linkPage, "/", linkDiagnostics);
await linkPage.keyboard.press("Tab");
const firstTab = await linkPage.evaluate(() => ({
  text: document.activeElement?.textContent?.trim() ?? "",
  href: document.activeElement?.getAttribute("href") ?? "",
}));
record(
  "a11y",
  "First Tab focuses the skip link",
  firstTab.href === "#main" && /skip to main content/i.test(firstTab.text),
  JSON.stringify(firstTab),
);
await linkPage.keyboard.press("Enter");
await sleep(150);
const skipState = await linkPage.evaluate(() => ({
  hash: location.hash,
  activeId: document.activeElement?.id ?? "",
}));
record("a11y", "Skip link moves focus to main content", skipState.hash === "#main" && skipState.activeId === "main", JSON.stringify(skipState));

/* ---------------- 4. Ecosystem map interactions ---------------- */

await linkPage.setViewport({ width: 1440, height: 1000 });
await gotoRoute(linkPage, "/", linkDiagnostics);
await linkPage.evaluate(() => document.querySelector("#ecosystem-heading")?.scrollIntoView({ block: "start" }));
await sleep(900);

const mapButtons = await linkPage.$$("button[aria-pressed]");
let inboxValidButton = null;
let visibleMapButtons = 0;
for (const button of mapButtons) {
  const box = await button.boundingBox();
  if (!box) continue;
  visibleMapButtons += 1;
  const text = await button.evaluate((el) => el.textContent ?? "");
  if (text.includes("InboxValid")) inboxValidButton = button;
}
record("ecosystem", "Ecosystem map renders 6 selectable desktop nodes", Boolean(inboxValidButton) && visibleMapButtons === 6, `${visibleMapButtons} visible of ${mapButtons.length} aria-pressed buttons`);
const initialPanel = await linkPage.$eval("#ecosystem-panel", (el) => el.textContent ?? "");
record("ecosystem", "Default panel invites a selection", /Start anywhere/i.test(initialPanel), initialPanel.slice(0, 60).replace(/\s+/g, " "));

if (inboxValidButton) {
  await inboxValidButton.click();
  await sleep(350);
  const selected = await linkPage.evaluate(() => ({
    pressed: Array.from(document.querySelectorAll("button[aria-pressed='true']"))
      .filter((el) => el.getClientRects().length > 0)
      .map((el) => el.textContent ?? ""),
    panel: document.querySelector("#ecosystem-panel")?.textContent ?? "",
    activeEdges: document.querySelectorAll('[class*="edgeActive"]').length,
    dimEdges: document.querySelectorAll('[class*="edgeDim"]').length,
    dimNodes: Array.from(document.querySelectorAll('[class*="nodeDimmed"]')).filter(
      (el) => el.getClientRects().length > 0,
    ).length,
  }));
  record(
    "ecosystem",
    "Selecting InboxValid highlights related links and dims the rest",
    selected.pressed.length === 1 && selected.pressed[0].includes("InboxValid") && /InboxValid/.test(selected.panel) && /Related products/.test(selected.panel) && /Clean contact data is the input/.test(selected.panel) && selected.activeEdges > 0 && selected.dimEdges > 0 && selected.dimNodes > 0,
    `activeEdges=${selected.activeEdges} dimEdges=${selected.dimEdges} dimNodes=${selected.dimNodes}`,
  );
  record("ecosystem", "Panel names related products and the illustrative relationship note", /Related products/.test(selected.panel) && /InboxReady/.test(selected.panel) && /Illustrative relationships/i.test(await linkPage.evaluate(() => document.body.innerText)), selected.panel.replace(/\s+/g, " ").slice(0, 160));

  // Escape key clears selection (keydown bubbles from the focused node to the map body).
  await linkPage.keyboard.press("Escape");
  await sleep(250);
  const afterEscape = await linkPage.evaluate(() => ({
    pressed: document.querySelectorAll("button[aria-pressed='true']").length,
    panel: document.querySelector("#ecosystem-panel")?.textContent ?? "",
  }));
  record("ecosystem", "Escape clears the selection", afterEscape.pressed === 0 && /Start anywhere/i.test(afterEscape.panel), `pressed=${afterEscape.pressed}`);

  // Keyboard activation with Enter.
  await inboxValidButton.focus();
  await linkPage.keyboard.press("Enter");
  await sleep(300);
  const afterKeyboard = await linkPage.evaluate(() => ({
    pressed: Array.from(document.querySelectorAll("button[aria-pressed='true']"))
      .filter((el) => el.getClientRects().length > 0)
      .map((el) => el.textContent ?? ""),
    panel: document.querySelector("#ecosystem-panel")?.textContent ?? "",
  }));
  record(
    "ecosystem",
    "Keyboard Enter selects a node",
    afterKeyboard.pressed.length === 1 && afterKeyboard.pressed[0].includes("InboxValid") && /InboxValid/.test(afterKeyboard.panel),
    `pressed=${afterKeyboard.pressed.length}`,
  );

  // Toggling the same node off with a second click.
  const again = await linkPage.$$("button[aria-pressed]");
  for (const button of again) {
    const box = await button.boundingBox();
    const text = await button.evaluate((el) => el.textContent ?? "");
    if (box && text.includes("InboxValid")) {
      await button.click();
      break;
    }
  }
  await sleep(250);
  const afterToggle = await linkPage.evaluate(
    () =>
      Array.from(document.querySelectorAll("button[aria-pressed='true']")).filter(
        (el) => el.getClientRects().length > 0,
      ).length,
  );
  record("ecosystem", "Clicking the selected node again clears it", afterToggle === 0, `pressed=${afterToggle}`);
}

// Plain-list alternative
const listResult = await linkPage.evaluate(() => {
  const summary = Array.from(document.querySelectorAll("#ecosystem summary")).find((el) =>
    /plain list/i.test(el.textContent ?? ""),
  );
  if (!summary) return { found: false };
  summary.click();
  const details = summary.closest("details");
  const links = details ? details.querySelectorAll("ul a[href^='/products/']").length : 0;
  return { found: true, open: Boolean(details?.open), links };
});
record("ecosystem", "Plain-list alternative opens with all six product links", listResult.found && listResult.open && listResult.links === 6, JSON.stringify(listResult));

// Screenshot of the selected state (viewport of the map).
if (inboxValidButton) {
  await inboxValidButton.click();
  await sleep(400);
  const mapBox = await linkPage.evaluate(() => {
    const el = document.querySelector("#ecosystem-panel")?.closest('[class*="panel"]') ?? document.querySelector("#ecosystem-panel");
    if (!el) return null;
    el.scrollIntoView({ block: "center" });
    return true;
  });
  if (mapBox) {
    await sleep(250);
    await linkPage.screenshot({ path: path.join(OUT, "ecosystem-selected-1440.png") });
    artifacts.screenshots.push("ecosystem-selected-1440.png");
  }
}

/* ---------------- 5. Products dropdown ---------------- */

await gotoRoute(linkPage, "/", linkDiagnostics);
const dropdownToggle = await linkPage.$('button[aria-controls="products-menu"]');
if (dropdownToggle) {
  await dropdownToggle.click();
  await linkPage.waitForSelector("#products-menu", { timeout: 3000 });
  const dropdown = await linkPage.evaluate(() => {
    const menu = document.querySelector("#products-menu");
    const header = document.querySelector("header");
    const rect = menu?.getBoundingClientRect();
    return {
      expanded: document.querySelector('button[aria-controls="products-menu"]')?.getAttribute("aria-expanded"),
      links: document.querySelectorAll("#products-menu a").length,
      menuTop: rect ? Math.round(rect.top) : null,
      menuBottom: rect ? Math.round(rect.bottom) : null,
      menuRight: rect ? Math.round(rect.right) : null,
      headerBottom: header ? Math.round(header.getBoundingClientRect().bottom) : null,
      vw: document.documentElement.clientWidth,
      vh: window.innerHeight,
    };
  });
  record("nav", "Products dropdown opens with 6 product links + all-products link", dropdown.expanded === "true" && dropdown.links === 7, JSON.stringify(dropdown));
  record(
    "nav",
    "Products dropdown is anchored below the header and stays inside the viewport",
    dropdown.menuTop !== null && dropdown.menuTop >= dropdown.headerBottom && dropdown.menuRight <= dropdown.vw && dropdown.menuBottom <= dropdown.vh,
    JSON.stringify({ menuTop: dropdown.menuTop, headerBottom: dropdown.headerBottom, menuRight: dropdown.menuRight, vw: dropdown.vw, menuBottom: dropdown.menuBottom, vh: dropdown.vh }),
  );

  await linkPage.keyboard.press("Escape");
  await sleep(200);
  const closed = await linkPage.evaluate(() => ({
    open: Boolean(document.querySelector("#products-menu")),
    focused: document.activeElement?.getAttribute("aria-controls") === "products-menu",
  }));
  record("nav", "Escape closes the products dropdown and restores focus", !closed.open && closed.focused, JSON.stringify(closed));

  await dropdownToggle.click();
  await linkPage.waitForSelector("#products-menu", { timeout: 3000 });
  const productLink = await linkPage.$('#products-menu a[href="/products/inboxvalid"]');
  if (productLink) {
    await productLink.click();
    await linkPage.waitForFunction(() => location.pathname === "/products/inboxvalid", { timeout: 8000 });
    await sleep(200);
    const navigated = await linkPage.evaluate(() => ({
      path: location.pathname,
      menuOpen: Boolean(document.querySelector("#products-menu")),
      h1: document.querySelector("h1")?.textContent?.trim() ?? "",
    }));
    record("nav", "Product link navigates and closes the dropdown", navigated.path === "/products/inboxvalid" && !navigated.menuOpen, JSON.stringify(navigated));
  }
} else {
  record("nav", "Products dropdown toggle exists", false);
}

/* ---------------- 5b. Navigation landings, jump links, header alignment ---------------- */

// Nav clicks after scrolling must land at the top of the new document, with the
// page heading visible below the fixed-height header (regression for the removed
// global smooth-scroll that made App Router navigations settle mid-page).
const navLandingPairs = [
  { from: "/", to: "/solutions" },
  { from: "/ecosystem", to: "/company" },
  { from: "/products/inboxvalid", to: "/ecosystem" },
];
const navLandingFailures = [];
const navLandingDetail = [];
for (const pair of navLandingPairs) {
  await linkPage.setViewport({ width: 1440, height: 900 });
  await gotoRoute(linkPage, pair.from, linkDiagnostics);
  await linkPage.evaluate(() => window.scrollTo(0, Math.min(1600, document.documentElement.scrollHeight)));
  await sleep(180);
  const navLink = await linkPage.$(`nav[aria-label="Primary"] a[href="${pair.to}"]`);
  if (!navLink) {
    navLandingFailures.push(`${pair.from} → ${pair.to}: nav link not found`);
    continue;
  }
  await navLink.click();
  await linkPage.waitForFunction((target) => location.pathname === target, { timeout: 8000 }, pair.to);
  await sleep(550);
  const landed = await linkPage.evaluate(() => {
    const h1 = document.querySelector("main h1");
    const header = document.querySelector("header");
    const rect = h1?.getBoundingClientRect();
    return {
      path: location.pathname,
      scrollY: Math.round(window.scrollY),
      headerBottom: header ? Math.round(header.getBoundingClientRect().bottom) : 0,
      h1Top: rect ? Math.round(rect.top) : null,
      vh: window.innerHeight,
    };
  });
  const ok =
    landed.path === pair.to &&
    landed.scrollY <= 2 &&
    landed.h1Top !== null &&
    landed.h1Top >= landed.headerBottom - 1 &&
    landed.h1Top < landed.vh - 120;
  navLandingDetail.push(`${pair.from}→${pair.to} scrollY=${landed.scrollY} h1Top=${landed.h1Top}`);
  if (!ok) navLandingFailures.push(`${pair.from}→${pair.to}: ${JSON.stringify(landed)}`);
}
record(
  "nav",
  "Primary nav links from scrolled pages land at scrollY 0 with the h1 below the header",
  navLandingFailures.length === 0,
  navLandingFailures.length ? navLandingFailures.join(" ; ") : navLandingDetail.join(" ; "),
);

// /products in-page jump links must clear the sticky header, glide smoothly
// (Lenis), update the URL hash and move focus to the target section.
await linkPage.setViewport({ width: 1440, height: 900 });
await gotoRoute(linkPage, "/products", linkDiagnostics, 400);
const jumpLink = await linkPage.$('nav[aria-label="Product layers"] a[href="#layer-voice"]');
if (jumpLink) {
  const historyBefore = await linkPage.evaluate(() => history.length);
  await jumpLink.click();
  await sleep(140);
  const midJump = await linkPage.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    smoothActive: document.documentElement.classList.contains("lenis-smooth"),
  }));
  await linkPage
    .waitForFunction(() => {
      const target = document.getElementById("layer-voice");
      const root = document.documentElement;
      if (!target || root.classList.contains("lenis-smooth")) return false;
      const top = target.getBoundingClientRect().top;
      return top >= 80 && top <= 115 && document.activeElement?.id === "layer-voice";
    }, { timeout: 4000 })
    .catch(() => {});
  await sleep(120);
  const jumped = await linkPage.evaluate((before) => {
    const header = document.querySelector("header");
    const target = document.getElementById("layer-voice");
    const heading = document.getElementById("layer-heading-voice");
    const hr = target?.getBoundingClientRect();
    const hd = heading?.getBoundingClientRect();
    return {
      hash: location.hash,
      path: location.pathname,
      headerBottom: header ? Math.round(header.getBoundingClientRect().bottom) : 0,
      targetTop: hr ? Math.round(hr.top) : null,
      headingTop: hd ? Math.round(hd.top) : null,
      headingBottom: hd ? Math.round(hd.bottom) : null,
      vh: window.innerHeight,
      scrollY: Math.round(window.scrollY),
      activeId: document.activeElement?.id ?? "",
      scrollPaddingTop: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop),
      historyBefore: before,
      historyLength: history.length,
      lenisSmooth: document.documentElement.classList.contains("lenis-smooth"),
    };
  }, historyBefore);
  record(
    "scroll",
    "Layer jump links glide via Lenis, clear the sticky header, update the hash and focus the target",
    jumped.path === "/products" &&
      jumped.hash === "#layer-voice" &&
      !jumped.lenisSmooth &&
      midJump.scrollY > 0 &&
      midJump.scrollY < jumped.scrollY - 50 &&
      jumped.targetTop !== null &&
      Math.abs(jumped.targetTop - jumped.scrollPaddingTop) <= 2 &&
      jumped.targetTop >= jumped.headerBottom - 1 &&
      jumped.headingTop !== null &&
      jumped.headingTop >= jumped.headerBottom - 1 &&
      jumped.headingBottom !== null &&
      jumped.headingBottom <= jumped.vh &&
      jumped.activeId === "layer-voice" &&
      jumped.historyLength === jumped.historyBefore + 1,
    `midY=${midJump.scrollY} smooth=${midJump.smoothActive} ; ${JSON.stringify(jumped)}`,
  );
} else {
  record("scroll", "Products layer jump link exists", false);
}

// Inner-page summary asides should share the header eyebrow's top line.
const asideRoutes = [
  "/products",
  "/ecosystem",
  "/company",
  "/careers",
  "/contact",
  "/privacy",
  "/concept",
  "/design-system",
];
const asideFailures = [];
const asideDetail = [];
await linkPage.setViewport({ width: 1440, height: 900 });
for (const route of asideRoutes) {
  await gotoRoute(linkPage, route, linkDiagnostics);
  const align = await linkPage.evaluate(() => {
    const section = document.querySelector("main > section");
    const grid = section?.firstElementChild;
    if (!grid || grid.children.length < 2) return null;
    const copy = grid.children[0];
    const aside = grid.children[1];
    const meta = copy.querySelector("p");
    const metaRect = meta?.getBoundingClientRect();
    const asideRect = aside.getBoundingClientRect();
    return {
      metaTop: metaRect ? Math.round(metaRect.top) : null,
      asideTop: Math.round(asideRect.top),
      asideWidth: Math.round(asideRect.width),
      asideHeight: Math.round(asideRect.height),
    };
  });
  if (!align || align.metaTop === null) {
    asideFailures.push(`${route}: page-header grid not found`);
    continue;
  }
  const diff = Math.abs(align.asideTop - align.metaTop);
  asideDetail.push(`${route} Δ${diff}px`);
  if (diff > 2 || align.asideWidth < 200 || align.asideHeight < 40) {
    asideFailures.push(`${route}: ${JSON.stringify(align)}`);
  }
}
record(
  "layout",
  "Inner-page summary cards top-align with the header eyebrow across 8 pages",
  asideFailures.length === 0,
  asideFailures.length ? asideFailures.join(" ; ") : asideDetail.join(" ; "),
);

/* ---------------- 6. Mobile menu dialog ---------------- */

await linkPage.setViewport({ width: 390, height: 844 });
await gotoRoute(linkPage, "/", linkDiagnostics);
const menuToggle = await linkPage.$('button[aria-controls="mobile-menu"]');
if (menuToggle) {
  await menuToggle.click();
  await linkPage.waitForSelector("#mobile-menu", { timeout: 3000 });
  await sleep(200);
  const opened = await linkPage.evaluate(() => {
    const panel = document.querySelector("#mobile-menu");
    return {
      role: panel?.getAttribute("role"),
      modal: panel?.getAttribute("aria-modal"),
      expanded: document.querySelector('button[aria-controls="mobile-menu"]')?.getAttribute("aria-expanded"),
      focusInside: Boolean(panel?.contains(document.activeElement)),
      bodyOverflow: document.body.style.overflow,
    };
  });
  record("nav", "Mobile menu opens as a dialog and moves focus inside", opened.role === "dialog" && opened.modal === "true" && opened.expanded === "true" && opened.focusInside && opened.bodyOverflow === "hidden", JSON.stringify(opened));
  await linkPage.screenshot({ path: path.join(OUT, "mobile-menu-390.png") });
  artifacts.screenshots.push("mobile-menu-390.png");

  // Tab loops within the dialog: tab through more focusables than exist.
  await linkPage.keyboard.press("Escape");
  await sleep(200);
  const escaped = await linkPage.evaluate(() => ({
    open: Boolean(document.querySelector("#mobile-menu")),
    focused: document.activeElement?.getAttribute("aria-controls") === "mobile-menu",
    bodyOverflow: document.body.style.overflow,
  }));
  record("nav", "Escape closes the mobile menu and returns focus to the toggle", !escaped.open && escaped.focused && escaped.bodyOverflow !== "hidden", JSON.stringify(escaped));

  await linkPage.evaluate(() => window.scrollTo(0, Math.min(1400, document.documentElement.scrollHeight)));
  await sleep(600);
  const beforeScrolledMenu = await linkPage.evaluate(() => Math.round(window.scrollY));
  await menuToggle.click();
  await linkPage.waitForSelector("#mobile-menu", { timeout: 3000 });
  await sleep(320);
  const scrolledMenu = await linkPage.evaluate(() => {
    const panel = document.querySelector("#mobile-menu");
    const header = document.querySelector("header");
    const rect = panel?.getBoundingClientRect();
    const headerRect = header?.getBoundingClientRect();
    return {
      scrollY: Math.round(window.scrollY),
      headerBottom: headerRect ? Math.round(headerRect.bottom) : 0,
      panelTop: rect ? Math.round(rect.top) : null,
      panelHeight: rect ? Math.round(rect.height) : 0,
      vh: window.innerHeight,
      lenisStopped: document.documentElement.classList.contains("lenis-stopped"),
      bodyOverflow: document.body.style.overflow,
    };
  });
  await linkPage.mouse.move(195, Math.round((scrolledMenu.panelTop ?? 72) + Math.max(60, (scrolledMenu.panelHeight || 300) / 2)));
  await linkPage.mouse.wheel({ deltaY: 500 });
  await sleep(350);
  const scrolledMenuAfterWheelY = await linkPage.evaluate(() => Math.round(window.scrollY));
  record(
    "nav",
    "Scrolled mobile menu fills the viewport, pauses Lenis and blocks page scrolling",
    beforeScrolledMenu > 300 &&
      scrolledMenu.scrollY === beforeScrolledMenu &&
      scrolledMenu.panelTop !== null &&
      Math.abs(scrolledMenu.panelTop - scrolledMenu.headerBottom) <= 1 &&
      scrolledMenu.panelHeight >= scrolledMenu.vh - scrolledMenu.headerBottom - 1 &&
      scrolledMenu.lenisStopped &&
      scrolledMenu.bodyOverflow === "hidden" &&
      scrolledMenuAfterWheelY === beforeScrolledMenu,
    `beforeY=${beforeScrolledMenu} afterWheelY=${scrolledMenuAfterWheelY} ${JSON.stringify(scrolledMenu)}`,
  );

  await linkPage.keyboard.press("Escape");
  await sleep(420);
  const closedScrolledMenu = await linkPage.evaluate(() => ({
    open: Boolean(document.querySelector("#mobile-menu")),
    focused: document.activeElement?.getAttribute("aria-controls") === "mobile-menu",
    scrollY: Math.round(window.scrollY),
    bodyOverflow: document.body.style.overflow,
    lenisStopped: document.documentElement.classList.contains("lenis-stopped"),
  }));
  record(
    "nav",
    "Escape closes the scrolled mobile menu without losing scroll position",
    !closedScrolledMenu.open &&
      closedScrolledMenu.focused &&
      closedScrolledMenu.bodyOverflow !== "hidden" &&
      !closedScrolledMenu.lenisStopped &&
      Math.abs(closedScrolledMenu.scrollY - beforeScrolledMenu) <= 2,
    `beforeY=${beforeScrolledMenu} ${JSON.stringify(closedScrolledMenu)}`,
  );

  await menuToggle.click();
  await linkPage.waitForSelector("#mobile-menu", { timeout: 3000 });
  const mobileLink = await linkPage.$('#mobile-menu a[href="/ecosystem"]');
  if (mobileLink) {
    await mobileLink.click();
    await linkPage.waitForFunction(() => location.pathname === "/ecosystem", { timeout: 8000 });
    await sleep(650);
    const mobileNav = await linkPage.evaluate(() => {
      const h1 = document.querySelector("main h1");
      const header = document.querySelector("header");
      const rect = h1?.getBoundingClientRect();
      return {
        path: location.pathname,
        open: Boolean(document.querySelector("#mobile-menu")),
        bodyOverflow: document.body.style.overflow,
        lenisStopped: document.documentElement.classList.contains("lenis-stopped"),
        scrollY: Math.round(window.scrollY),
        headerBottom: header ? Math.round(header.getBoundingClientRect().bottom) : 0,
        h1Top: rect ? Math.round(rect.top) : null,
        vh: window.innerHeight,
      };
    });
    record(
      "nav",
      "Mobile link from a scrolled page navigates, closes the menu and lands at scrollY 0 with the h1 visible",
      mobileNav.path === "/ecosystem" &&
        !mobileNav.open &&
        mobileNav.bodyOverflow !== "hidden" &&
        !mobileNav.lenisStopped &&
        mobileNav.scrollY <= 2 &&
        mobileNav.h1Top !== null &&
        mobileNav.h1Top >= mobileNav.headerBottom - 1 &&
        mobileNav.h1Top < mobileNav.vh - 100,
      JSON.stringify(mobileNav),
    );
  }
} else {
  record("nav", "Mobile menu toggle exists", false);
}

/* ---------------- 7. Contact form flow ---------------- */

await linkPage.setViewport({ width: 1440, height: 1000 });
await gotoRoute(linkPage, "/contact", linkDiagnostics, 350);

const submitButton = await linkPage.$('form button[type="submit"]');
if (submitButton) {
  await submitButton.click();
  await sleep(300);
  const emptyState = await linkPage.evaluate(() => ({
    invalid: document.querySelectorAll('form [aria-invalid="true"]').length,
    alert: document.querySelector('form [role="alert"]')?.textContent ?? "",
    focused: document.activeElement?.getAttribute("name"),
  }));
  record("contact", "Empty submit shows inline errors and focuses the first invalid field", emptyState.invalid >= 3 && /details need attention/i.test(emptyState.alert) && emptyState.focused === "name", JSON.stringify(emptyState));

  await linkPage.type('form input[name="name"]', "Asha Rao");
  await linkPage.type('form input[name="email"]', "asha.rao@example.com");
  await linkPage.type('form input[name="company"]', "Northwind Logistics");
  await linkPage.select('form select[name="topic"]', "Product enquiry");
  await linkPage.select('form select[name="product"]', "InboxValid");
  await linkPage.type(
    'form textarea[name="message"]',
    "We run transactional email for about forty thousand shipments a month and want to understand how InboxValid would fit alongside our current sending stack.",
  );

  const clearedErrors = await linkPage.evaluate(() => document.querySelectorAll('form [aria-invalid="true"]').length);
  record("contact", "Editing fields clears their validation errors", clearedErrors === 0, `remaining invalid=${clearedErrors}`);

  await submitButton.click();
  await linkPage.waitForFunction(() => /Your message is ready/i.test(document.body.innerText), { timeout: 10000 });
  await sleep(300);
  const prepared = await linkPage.evaluate(() => {
    const heading = Array.from(document.querySelectorAll("h2")).find((el) => /Your message is ready/i.test(el.textContent ?? ""));
    const form = document.querySelector("form");
    const mailto = Array.from(document.querySelectorAll("a")).find((el) =>
      /Open in email app/i.test(el.textContent ?? ""),
    );
    const mailtoHref = mailto?.getAttribute("href") ?? "";
    return {
      formHidden: Boolean(form?.hidden),
      headingFocused: Boolean(heading && document.activeElement === heading),
      mailtoOk: mailtoHref.startsWith("mailto:hello@tvaram.com?subject=") && mailtoHref.includes("InboxValid") && mailtoHref.includes("&body="),
      bodyPreview: document.querySelector("pre")?.textContent?.slice(0, 110) ?? "",
      copyButton: Array.from(document.querySelectorAll("button")).some((el) => /Copy message/i.test(el.textContent ?? "")),
    };
  });
  record(
    "contact",
    "Valid submit prepares an email with mailto link and review panel",
    prepared.formHidden && prepared.headingFocused && prepared.mailtoOk && /Hi Tvaram team/.test(prepared.bodyPreview) && prepared.copyButton,
    JSON.stringify({ ...prepared, bodyPreview: undefined }),
  );

  // Copy button: works with clipboard permission in headless Chromium; fall back to checking status text.
  try {
    const context = browser.defaultBrowserContext();
    await context.overridePermissions(BASE, ["clipboard-read", "clipboard-write"]);
  } catch {
    /* permissions API is best-effort */
  }
  const copyButton = await linkPage.evaluateHandle(() =>
    Array.from(document.querySelectorAll("button")).find((el) => /Copy message/i.test(el.textContent ?? "")),
  );
  const copyEl = copyButton.asElement();
  if (copyEl) {
    await copyEl.click();
    await sleep(300);
    const copyState = await linkPage.evaluate(() => ({
      status: document.querySelector('[role="status"]')?.textContent?.trim() ?? "",
      buttonText: Array.from(document.querySelectorAll("button")).find((el) => /Copied|Copy message/i.test(el.textContent ?? ""))?.textContent?.trim() ?? "",
    }));
    record("contact", "Copy message gives status feedback", /Copied the subject line|couldn’t be copied|blocked/i.test(copyState.status) || /Copied/.test(copyState.buttonText), JSON.stringify(copyState));
  }

  const editButton = await linkPage.evaluateHandle(() =>
    Array.from(document.querySelectorAll("button")).find((el) => /Edit message/i.test(el.textContent ?? "")),
  );
  const editEl = editButton.asElement();
  if (editEl) {
    await editEl.click();
    await sleep(300);
    const edited = await linkPage.evaluate(() => ({
      formHidden: Boolean(document.querySelector("form")?.hidden),
      focused: document.activeElement?.getAttribute("name"),
      name: document.querySelector('form input[name="name"]')?.value,
      messageLength: document.querySelector('form textarea[name="message"]')?.value.length,
    }));
    record("contact", "Edit message restores the form, keeps values and focuses the textarea", !edited.formHidden && edited.focused === "message" && edited.name === "Asha Rao" && edited.messageLength > 40, JSON.stringify(edited));
  }
} else {
  record("contact", "Contact form submit button exists", false);
}

/* ---------------- 7b. Lenis smooth scrolling, progress & navigation ---------------- */

await linkPage.setViewport({ width: 1440, height: 900 });
await gotoRoute(linkPage, "/", linkDiagnostics, 400);
const smoothReady = await linkPage.evaluate(() => {
  const progress = document.querySelector("header span[aria-hidden='true']");
  const header = document.querySelector("header");
  const match = /scaleX\(([-0-9.]+)\)/.exec(progress?.style.transform ?? "");
  return {
    lenisClass: document.documentElement.classList.contains("lenis"),
    lenisVersion: window.lenis?.version ?? null,
    progressScale: match ? parseFloat(match[1]) : null,
    progressOpacity: progress ? getComputedStyle(progress).opacity : null,
    headerScrolled: Boolean(header?.className.includes("scrolled")),
  };
});
record(
  "scroll",
  "Lenis initialises and the header progress hairline is hidden at the top of the page",
  smoothReady.lenisClass &&
    smoothReady.lenisVersion === "1.3.32" &&
    smoothReady.progressScale === 0 &&
    smoothReady.progressOpacity === "0" &&
    !smoothReady.headerScrolled,
  JSON.stringify(smoothReady),
);

await linkPage.mouse.move(720, 500);
await linkPage.mouse.wheel({ deltaY: 1000 });
const glideSamples = [];
for (let step = 0; step < 5; step += 1) {
  await sleep(70);
  glideSamples.push(await linkPage.evaluate(() => Math.round(window.scrollY)));
}
await sleep(1000);
const glided = await linkPage.evaluate(() => {
  const progress = document.querySelector("header span[aria-hidden='true']");
  const header = document.querySelector("header");
  const match = /scaleX\(([-0-9.]+)\)/.exec(progress?.style.transform ?? "");
  return {
    scrollY: Math.round(window.scrollY),
    progressScale: match ? parseFloat(match[1]) : null,
    progressOpacity: progress ? getComputedStyle(progress).opacity : null,
    headerScrolled: Boolean(header?.className.includes("scrolled")),
    backdrop: header ? getComputedStyle(header, "::before").backdropFilter : "",
    lenisActive: document.documentElement.classList.contains("lenis"),
  };
});
record(
  "scroll",
  "Mouse wheel glides via Lenis, settles and advances the header progress hairline",
  glideSamples.some((value) => value > 0 && value < glided.scrollY) &&
    glided.scrollY >= 600 &&
    glided.scrollY <= 1150 &&
    glided.progressScale !== null &&
    glided.progressScale > 0.05 &&
    glided.progressScale < 1 &&
    glided.progressOpacity === "1" &&
    glided.headerScrolled &&
    /blur\(/.test(glided.backdrop) &&
    glided.lenisActive,
  `samples=${glideSamples.join(",")} ${JSON.stringify(glided)}`,
);

const navAfterGlide = await linkPage.$('nav[aria-label="Primary"] a[href="/company"]');
if (navAfterGlide) {
  await navAfterGlide.click();
  await linkPage.waitForFunction(() => location.pathname === "/company", { timeout: 8000 });
  await sleep(650);
  const landedAfterGlide = await linkPage.evaluate(() => {
    const h1 = document.querySelector("main h1");
    const header = document.querySelector("header");
    return {
      path: location.pathname,
      scrollY: Math.round(window.scrollY),
      lenisSmooth: document.documentElement.classList.contains("lenis-smooth"),
      h1Top: h1 ? Math.round(h1.getBoundingClientRect().top) : null,
      headerBottom: header ? Math.round(header.getBoundingClientRect().bottom) : 0,
      vh: window.innerHeight,
    };
  });
  record(
    "scroll",
    "Clicking a primary nav link after Lenis scrolling lands at the top of the new page",
    landedAfterGlide.path === "/company" &&
      landedAfterGlide.scrollY <= 2 &&
      !landedAfterGlide.lenisSmooth &&
      landedAfterGlide.h1Top !== null &&
      landedAfterGlide.h1Top >= landedAfterGlide.headerBottom - 1 &&
      landedAfterGlide.h1Top < landedAfterGlide.vh - 120,
    JSON.stringify(landedAfterGlide),
  );
} else {
  record("scroll", "Primary nav link exists after Lenis scrolling", false);
}

/* ---------------- 8. Reduced motion ---------------- */

const reducedPage = await browser.newPage();
const reducedDiagnostics = await attachDiagnostics(reducedPage);
await reducedPage.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await reducedPage.setViewport({ width: 1440, height: 1000 });
await gotoRoute(reducedPage, "/", reducedDiagnostics, 400);
const reduced = await reducedPage.evaluate(() => {
  const button = document.querySelector("button, a");
  const style = button ? getComputedStyle(button) : null;
  const durations = (style?.transitionDuration ?? "0s").split(",").map((value) => value.trim());
  return {
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    transitionDurations: durations,
    transitionOff: durations.every((value) => value === "0s" || parseFloat(value) <= 0.001 || value === "0.01ms"),
    revealNodes: document.querySelectorAll("[data-reveal]").length,
    lenisClass: document.documentElement.classList.contains("lenis"),
    lenisVersion: window.lenis?.version ?? null,
  };
});
record(
  "a11y",
  "prefers-reduced-motion disables Lenis, smooth scroll, transitions and scroll reveals",
  reduced.scrollBehavior === "auto" &&
    reduced.transitionOff &&
    reduced.revealNodes === 0 &&
    !reduced.lenisClass &&
    !reduced.lenisVersion,
  JSON.stringify(reduced),
);

// Keyboard focus ring is visible on an interactive element.
await reducedPage.keyboard.press("Tab");
const focusRing = await reducedPage.evaluate(() => {
  const el = document.activeElement;
  if (!el) return null;
  const style = getComputedStyle(el);
  return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth, outlineColor: style.outlineColor };
});
record("a11y", "Keyboard focus shows a visible outline", Boolean(focusRing && focusRing.outlineStyle !== "none" && parseFloat(focusRing.outlineWidth) >= 2), JSON.stringify(focusRing));

// With reduced motion, in-page hash links use native instant jumps with the
// same sticky-header offset, and Lenis must not attach at all.
await gotoRoute(reducedPage, "/products", reducedDiagnostics, 350);
await reducedPage.click('nav[aria-label="Product layers"] a[href="#layer-data"]');
await sleep(180);
const reducedJump = await reducedPage.evaluate(() => {
  const target = document.getElementById("layer-data");
  const header = document.querySelector("header");
  const rect = target?.getBoundingClientRect();
  return {
    hash: location.hash,
    scrollY: Math.round(window.scrollY),
    targetTop: rect ? Math.round(rect.top) : null,
    scrollPaddingTop: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop),
    headerBottom: header ? Math.round(header.getBoundingClientRect().bottom) : 0,
    lenisClass: document.documentElement.classList.contains("lenis"),
    lenisVersion: window.lenis?.version ?? null,
  };
});
record(
  "a11y",
  "Reduced-motion hash links jump natively below the header without Lenis",
  reducedJump.hash === "#layer-data" &&
    reducedJump.scrollY > 100 &&
    reducedJump.targetTop !== null &&
    Math.abs(reducedJump.targetTop - reducedJump.scrollPaddingTop) <= 2 &&
    reducedJump.targetTop >= reducedJump.headerBottom - 1 &&
    !reducedJump.lenisClass &&
    !reducedJump.lenisVersion,
  JSON.stringify(reducedJump),
);

await reducedPage.close();
/* ---------------- 9. Deployment readiness audit ---------------- */

const auditFetch = (pathname) => fetch(`${BASE}${pathname}`, { redirect: "manual" });
const auditHomeResponse = await auditFetch("/");
const auditHomeHtml = await auditHomeResponse.text();
const auditCanonical = /<link rel="canonical" href="([^"]+)"/.exec(auditHomeHtml)?.[1] ?? "";
let auditOrigin = "";
try {
  auditOrigin = new URL(auditCanonical).origin;
} catch {
  auditOrigin = "";
}
const auditHeadLinks = Array.from(auditHomeHtml.matchAll(/<link\b[^>]*>/g), (match) => match[0]);
const auditHead = {
  canonical: auditCanonical,
  origin: auditOrigin,
  manifest: auditHeadLinks.some((tag) => /rel="manifest"/.test(tag) && /href="\/manifest\.webmanifest"/.test(tag)),
  favicon: auditHeadLinks.some((tag) => /rel="icon"/.test(tag) && /href="\/favicon\.ico/.test(tag)),
  svgIcon: auditHeadLinks.some((tag) => /rel="icon"/.test(tag) && /href="\/icon\.svg/.test(tag)),
  appleIcon: auditHeadLinks.some((tag) => /rel="apple-touch-icon"/.test(tag) && /href="\/apple-icon\.png/.test(tag)),
  themeColor: /<meta name="theme-color" content="#f7f7f4"/i.test(auditHomeHtml),
};
record(
  "deploy",
  "Home exposes a canonical origin, web manifest, favicon, SVG icon and Apple touch icon",
  auditHomeResponse.status === 200 &&
    /^https:\/\/[^/]+$/.test(auditCanonical) &&
    auditHead.manifest &&
    auditHead.favicon &&
    auditHead.svgIcon &&
    auditHead.appleIcon,
  JSON.stringify(auditHead),
);

// Security headers must be present on HTML pages, static metadata routes and API responses.
const auditHeaderTargets = ["/", "/products/inboxvalid", "/robots.txt", "/icon.svg", "/api/contact"];
const auditHeaderRows = [];
for (const pathname of auditHeaderTargets) {
  const response = await auditFetch(pathname);
  const csp = response.headers.get("content-security-policy") ?? "";
  const permissions = response.headers.get("permissions-policy") ?? "";
  auditHeaderRows.push({
    pathname,
    status: response.status,
    contentType: response.headers.get("content-type") ?? "",
    nosniff: response.headers.get("x-content-type-options") === "nosniff",
    frameDeny: response.headers.get("x-frame-options") === "DENY",
    referrer: response.headers.get("referrer-policy") === "strict-origin-when-cross-origin",
    permissions:
      /camera=\(\)/.test(permissions) &&
      /microphone=\(\)/.test(permissions) &&
      /geolocation=\(\)/.test(permissions) &&
      /payment=\(\)/.test(permissions) &&
      /usb=\(\)/.test(permissions),
    hsts: /max-age=31536000/.test(response.headers.get("strict-transport-security") ?? "") && /includeSubDomains/.test(response.headers.get("strict-transport-security") ?? ""),
    noPoweredBy: !response.headers.has("x-powered-by"),
    csp:
      /default-src 'self'/.test(csp) &&
      /script-src 'self' 'unsafe-inline'/.test(csp) &&
      !/unsafe-eval/.test(csp) &&
      /object-src 'none'/.test(csp) &&
      /base-uri 'self'/.test(csp) &&
      /form-action 'self'/.test(csp) &&
      /frame-ancestors 'none'/.test(csp),
  });
}
record(
  "deploy",
  "Security headers, HSTS, CSP and no x-powered-by apply to pages, metadata routes and the API",
  auditHeaderRows.every(
    (row) =>
      row.nosniff &&
      row.frameDeny &&
      row.referrer &&
      row.permissions &&
      row.hsts &&
      row.noPoweredBy &&
      row.csp,
  ) &&
    auditHeaderRows.find((row) => row.pathname === "/api/contact")?.status === 405,
  JSON.stringify(auditHeaderRows),
);

// robots.txt, sitemap.xml and the manifest must agree on the canonical origin.
const auditRobotsResponse = await auditFetch("/robots.txt");
const auditRobots = await auditRobotsResponse.text();
record(
  "deploy",
  "robots.txt allows public pages, blocks /api/ and advertises the canonical host and sitemap",
  auditRobotsResponse.status === 200 &&
    /text\/plain/.test(auditRobotsResponse.headers.get("content-type") ?? "") &&
    /User-Agent: \*/.test(auditRobots) &&
    /Allow: \//.test(auditRobots) &&
    /Disallow: \/api\//.test(auditRobots) &&
    auditOrigin !== "" &&
    auditRobots.includes(`Host: ${new URL(auditOrigin).host}\n`) &&
    auditRobots.includes(`Sitemap: ${auditOrigin}/sitemap.xml`),
  JSON.stringify({ origin: auditOrigin, body: auditRobots }),
);

const auditSitemapResponse = await auditFetch("/sitemap.xml");
const auditSitemap = await auditSitemapResponse.text();
const auditSitemapLocs = Array.from(auditSitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
const auditSitemapUnique = new Set(auditSitemapLocs);
record(
  "deploy",
  "sitemap.xml lists 16 unique canonical URLs on the site origin",
  auditSitemapResponse.status === 200 &&
    /application\/xml/.test(auditSitemapResponse.headers.get("content-type") ?? "") &&
    auditOrigin !== "" &&
    auditSitemapLocs.length === 16 &&
    auditSitemapUnique.size === 16 &&
    auditSitemapLocs.every((loc) => loc.startsWith(`${auditOrigin}/`)) &&
    auditSitemapLocs.includes(`${auditOrigin}/`) &&
    auditSitemapLocs.includes(`${auditOrigin}/products/inboxvalid`) &&
    auditSitemapLocs.includes(`${auditOrigin}/privacy`) &&
    auditSitemapLocs.includes(`${auditOrigin}/design-system`) &&
    auditSitemapLocs.includes(`${auditOrigin}/concept`) &&
    !auditSitemapLocs.some((loc) => /does-not-exist|inbox$/.test(loc)),
  JSON.stringify({ status: auditSitemapResponse.status, count: auditSitemapLocs.length, origin: auditOrigin }),
);

const auditManifestResponse = await auditFetch("/manifest.webmanifest");
let auditManifest = null;
try {
  auditManifest = await auditManifestResponse.json();
} catch {
  auditManifest = null;
}
const auditManifestIcons = Array.isArray(auditManifest?.icons) ? auditManifest.icons : [];
record(
  "deploy",
  "manifest.webmanifest declares a standalone app with 192 and 512 any/maskable icons",
  auditManifestResponse.status === 200 &&
    /application\/manifest\+json/.test(auditManifestResponse.headers.get("content-type") ?? "") &&
    auditManifest?.short_name === "Tvaram" &&
    auditManifest?.start_url === "/" &&
    auditManifest?.display === "standalone" &&
    /^#f7f7f4$/i.test(auditManifest?.background_color ?? "") &&
    auditManifestIcons.some((icon) => icon.sizes === "192x192" && icon.purpose === "any" && icon.src === "/icon-192.png") &&
    auditManifestIcons.some((icon) => icon.sizes === "192x192" && icon.purpose === "maskable") &&
    auditManifestIcons.some((icon) => icon.sizes === "512x512" && icon.purpose === "any" && icon.src === "/icon-512.png") &&
    auditManifestIcons.some((icon) => icon.sizes === "512x512" && icon.purpose === "maskable"),
  JSON.stringify({ status: auditManifestResponse.status, manifest: auditManifest }),
);

// Static icons: verify magic bytes and PNG dimensions so broken placeholders can't ship.
const pngInfo = async (pathname) => {
  const response = await auditFetch(pathname);
  const bytes = Buffer.from(await response.arrayBuffer());
  const isPng = bytes.length > 24 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return {
    pathname,
    status: response.status,
    type: response.headers.get("content-type") ?? "",
    png: isPng,
    width: isPng ? bytes.readUInt32BE(16) : null,
    height: isPng ? bytes.readUInt32BE(20) : null,
    bytes: bytes.length,
  };
};
const auditFaviconResponse = await auditFetch("/favicon.ico");
const auditFavicon = Buffer.from(await auditFaviconResponse.arrayBuffer());
const auditSvgResponse = await auditFetch("/icon.svg");
const auditSvg = await auditSvgResponse.text();
const auditPngRows = await Promise.all(
  ["/apple-icon.png", "/icon-192.png", "/icon-512.png", "/opengraph-image"].map(pngInfo),
);
const [auditApple, auditIcon192, auditIcon512, auditOg] = auditPngRows;
record(
  "deploy",
  "Favicon, SVG icon, PNG app icons and Open Graph image are valid assets",
  auditFaviconResponse.status === 200 &&
    /image\/x-icon/.test(auditFaviconResponse.headers.get("content-type") ?? "") &&
    auditFavicon.length > 1000 &&
    auditFavicon.subarray(0, 4).equals(Buffer.from([0x00, 0x00, 0x01, 0x00])) &&
    auditSvgResponse.status === 200 &&
    /image\/svg\+xml/.test(auditSvgResponse.headers.get("content-type") ?? "") &&
    /<svg[\s>]/.test(auditSvg) &&
    auditApple?.status === 200 &&
    auditApple.png &&
    auditApple.width === 180 &&
    auditApple.height === 180 &&
    auditIcon192?.status === 200 &&
    auditIcon192.png &&
    auditIcon192.width === 192 &&
    auditIcon192.height === 192 &&
    auditIcon512?.status === 200 &&
    auditIcon512.png &&
    auditIcon512.width === 512 &&
    auditIcon512.height === 512 &&
    auditOg?.status === 200 &&
    auditOg.png &&
    auditOg.width === 1200 &&
    auditOg.height === 630,
  JSON.stringify({ faviconBytes: auditFavicon.length, apple: auditApple, icon192: auditIcon192, icon512: auditIcon512, og: auditOg }),
);

// 404 handling: unknown app routes and unknown product slugs must both return a
// real 404 status with the branded not-found page and noindex metadata.
const auditNotFound = [];
for (const pathname of ["/products/does-not-exist", "/definitely-not-a-page"]) {
  const response = await auditFetch(pathname);
  const html = await response.text();
  auditNotFound.push({
    pathname,
    status: response.status,
    noindex: /<meta name="robots" content="noindex"/.test(html),
    title: /<title>Page not found \| Tvaram<\/title>/.test(html),
    customUi: html.includes("off the map") && html.includes("Back to home"),
  });
}
const auditValidProduct = await auditFetch("/products/inboxvalid");
const auditUnknownApi = await auditFetch("/api/unknown");
record(
  "deploy",
  "Unknown routes and product slugs return branded noindex 404s without affecting valid products",
  auditNotFound.every((row) => row.status === 404 && row.noindex && row.title && row.customUi) &&
    auditValidProduct.status === 200 &&
    auditUnknownApi.status === 404,
  JSON.stringify({ auditNotFound, validProduct: auditValidProduct.status, unknownApi: auditUnknownApi.status }),
);

// Trailing slashes should resolve permanently to the canonical non-slash URL.
const auditRedirects = [
  ["/products/", "/products"],
  ["/careers/", "/careers"],
];
const auditSlashRows = [];
for (const [from] of auditRedirects) {
  const response = await auditFetch(from);
  auditSlashRows.push({ from, status: response.status, location: response.headers.get("location") ?? "" });
  if (response.body) await response.body.cancel();
}
record(
  "deploy",
  "Trailing slashes redirect permanently to canonical paths",
  auditSlashRows.every(
    (row, index) => row.status === 308 && row.location === auditRedirects[index][1],
  ),
  JSON.stringify(auditSlashRows),
);

await linkPage.close();
await browser.close();

/* ---------------- Summary ---------------- */

fs.writeFileSync(
  path.join(OUT, "report.json"),
  JSON.stringify({ base: BASE, date: new Date().toISOString(), results, artifacts }, null, 2),
);

const failed = results.filter((result) => !result.ok);
console.log("\n" + "-".repeat(72));
console.log(`QA summary: ${results.length - failed.length}/${results.length} checks passed`);
if (failed.length > 0) {
  console.log("Failed checks:");
  for (const failure of failed) console.log(` - [${failure.group}] ${failure.name}: ${failure.detail}`);
}
console.log(`Screenshots: ${artifacts.screenshots.length} in ${OUT}`);
console.log(`Internal links checked: ${artifacts.internalLinks?.length ?? 0}; external: ${artifacts.externalLinks?.length ?? 0}`);
process.exit(failed.length > 0 ? 1 : 0);
