import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import styles from "./contact.module.css";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Start a conversation with Tvaram about email infrastructure, voice AI, data intelligence or financial technology. The form prepares an email in your own mail app.",
  path: "/contact",
});

const steps = [
  {
    title: "Prepare",
    description:
      "Enter your details. The server validates them and composes a plain-text email — nothing is transmitted or stored.",
  },
  {
    title: "Review",
    description:
      "Open the message in your email app, or copy it. Check the recipient and wording first.",
  },
  {
    title: "Send",
    description:
      "Send it from your own address when you are ready. Any reply comes directly to you.",
  },
];

const include = [
  "The problem and what it costs you today",
  "Systems already in place — CRM, warehouse, sending stack",
  "Scale and timeline context",
  "The product or layer, if you already have one in mind",
];

const exploreLinks = [
  {
    index: "01",
    label: "Products",
    description: "Six products across four layers of enterprise technology.",
    href: "/products",
  },
  {
    index: "02",
    label: "Ecosystem",
    description: "A map of how the portfolio could relate.",
    href: "/ecosystem",
  },
  {
    index: "03",
    label: "Careers",
    description: "Founding Engineers and Internships — apply through official forms.",
    href: "/careers",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start a conversation"
        title={
          <>
            Start with the problem.{" "}
            <span className={styles.titleMuted}>We’ll find the layer.</span>
          </>
        }
        description="Describe what you are trying to solve, the systems already in place and the outcome you have in mind. The form prepares an email you send from your own mail app."
        aside={
          <div className={styles.contactCard}>
            <p className={styles.cardEyebrow}>Direct contact</p>
            <dl className={styles.contactList}>
              <div className={styles.contactRow}>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className={styles.emailLink}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className={styles.contactRow}>
                <dt>Office</dt>
                <dd>
                  <address className={styles.address}>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city}, {site.address.region}{" "}
                    {site.address.postalCode}
                  </address>
                  <a
                    href={site.mapsUrl}
                    className={styles.inlineLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps
                    <ArrowUpRight size={13} />
                    <span className="srOnly"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className={styles.contactRow}>
                <dt>Entity</dt>
                <dd>
                  {site.legalName}
                  <span className={styles.cin}>CIN {site.cin}</span>
                </dd>
              </div>
            </dl>
            <p className={styles.contactNote}>
              Details published on tvaram.com.
            </p>
          </div>
        }
      />

      <section className={`section ${styles.main}`} aria-label="Contact form">
        <div className={`container ${styles.layout}`}>
          <ContactForm />

          <aside className={styles.rail} aria-label="How this form works">
            <div className={styles.railCard}>
              <p className={styles.railEyebrow}>How this works</p>
              <h2 className={styles.railTitle}>Prepared, not sent.</h2>
              <ol className={styles.steps}>
                {steps.map((step, index) => (
                  <li key={step.title} className={styles.step}>
                    <span className={styles.stepNum} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepText}>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.railCard}>
              <p className={styles.railEyebrow}>Helpful to include</p>
              <ul className={styles.includeList}>
                {include.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className={styles.railNote}>
              No account details, payment information or sensitive personal
              data, please. Nothing entered here is saved — the message is
              composed for you to send.
            </p>
          </aside>
        </div>
      </section>

      <section className={styles.explore} aria-labelledby="explore-heading">
        <div className="container">
          <div className={styles.exploreHead}>
            <div>
              <p className={styles.exploreEyebrow}>Meanwhile</p>
              <h2 id="explore-heading" className={`h2 ${styles.exploreTitle}`}>
                Looking for something specific?
              </h2>
            </div>
            <p className={styles.exploreText}>
              Three shortcuts into the portfolio and the company, if you would
              rather browse first.
            </p>
          </div>

          <ul className={styles.exploreGrid}>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.exploreLink}>
                  <span className={styles.exploreIndex}>{link.index}</span>
                  <span className={styles.exploreBody}>
                    <span className={styles.exploreLabel}>{link.label}</span>
                    <span className={styles.exploreDesc}>{link.description}</span>
                  </span>
                  <ArrowRight size={16} className={styles.exploreArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
