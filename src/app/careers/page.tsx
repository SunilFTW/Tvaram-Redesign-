import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import styles from "./careers.module.css";

export const metadata: Metadata = createMetadata({
  title: "Careers",
  description:
    "Tvaram invites applications for Founding Engineers and Internships through official Google Forms. This page points you to the official forms.",
  path: "/careers",
});

const glance = [
  { label: "Tracks", value: "Founding Engineers · Internships" },
  { label: "Company", value: "Tvaram Private Limited, Bengaluru" },
  { label: "Applications via", value: "Official Google Forms" },
  { label: "Process", value: "Direct with Tvaram" },
];

const tracks = [
  {
    index: "01",
    title: "Founding Engineers",
    lead: "For engineers who want to build across the portfolio.",
    text: "Tvaram invites applications for Founding Engineers through its official Google Form. Current scope, expectations and location details are set out in the form.",
    href: site.careers.engineers,
    formLabel: "Official Founding Engineers form",
  },
  {
    index: "02",
    title: "Internships",
    lead: "For early-career builders looking to contribute to live work.",
    text: "Tvaram also lists Internships on its public careers page. Duration, scope and requirements are described in the official form.",
    href: site.careers.internships,
    formLabel: "Official Internships form",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Join Tvaram"
        title={
          <>
            Build the next layer{" "}
            <span className={styles.titleMuted}>with Tvaram.</span>
          </>
        }
        description="Tvaram invites applications for Founding Engineers and Internships through its official Google Forms. Choose a track and complete the form directly with Tvaram."
        actions={
          <>
            <Button href={site.careers.engineers} external size="lg" withArrow>
              Founding Engineers
            </Button>
            <Button
              href={site.careers.internships}
              external
              variant="secondary"
              size="lg"
            >
              Internships
            </Button>
          </>
        }
        aside={
          <div className={styles.glance}>
            <p className={styles.glanceEyebrow}>Careers at a glance</p>
            <dl className={styles.glanceList}>
              {glance.map((row) => (
                <div key={row.label} className={styles.glanceRow}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.glanceNote}>
              Application links open Tvaram’s official Google Forms in a new
              tab.
            </p>
          </div>
        }
      />

      <section
        className={`section ${styles.tracks}`}
        aria-labelledby="careers-tracks-heading"
      >
        <div className="container">
          <SectionHeader
            index="01"
            eyebrow="Open tracks"
            headingId="careers-tracks-heading"
            align="split"
            title="Two ways to start."
            description="Both tracks are listed on Tvaram’s public careers page. Choose the one that fits and complete the official form — it opens in a new tab."
          />

          <div className={styles.trackGrid}>
            {tracks.map((track) => (
              <article key={track.title} className={styles.trackCard}>
                <div className={styles.trackTop}>
                  <span className={styles.trackIndex} aria-hidden="true">
                    {track.index}
                  </span>
                  <span className={styles.trackTag}>Official Google Form</span>
                </div>
                <h3 className={styles.trackTitle}>{track.title}</h3>
                <p className={styles.trackLead}>{track.lead}</p>
                <p className={styles.trackText}>{track.text}</p>
                <div className={styles.trackAction}>
                  <Button href={track.href} external withArrow>
                    Open application form
                  </Button>
                  <p className={styles.trackNote}>
                    {track.formLabel} · opens in a new tab
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.howNote}>
            Applications go directly to Tvaram through Google Forms, subject to
            Google’s terms and privacy policy. This site does not collect,
            review or store applications.
          </p>
        </div>
      </section>

      <CtaPanel
        eyebrow="Not the right track?"
        title="Start a different conversation."
        description="For product, partnership or enterprise services questions, use the contact page."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "About Tvaram", href: "/company" }}
      />
    </>
  );
}
