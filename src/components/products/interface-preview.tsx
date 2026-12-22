import type { Product } from "@/lib/products";
import styles from "./interface-preview.module.css";

const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ */
/* 1. InboxValid — validation overview                                 */
/* ------------------------------------------------------------------ */

const validationRows = [
  { address: "ananya.rao@example.com", result: "Valid", signal: "Mailbox reachable", tone: "ok" as const },
  { address: "purchasing@example.org", result: "Review", signal: "Role address", tone: "warn" as const },
  { address: "ops@example.invalid", result: "Invalid", signal: "No DNS record", tone: "bad" as const },
  { address: "ravi.k@example.co.in", result: "Valid", signal: "Mailbox reachable", tone: "ok" as const },
  { address: "hello@example-mail.test", result: "Review", signal: "New domain", tone: "warn" as const },
];

function ValidationPreview() {
  return (
    <div>
      <div className={styles.mockHeader}>
        <div>
          <p className={styles.mockTitle}>List verification</p>
          <p className={styles.mockSub}>Sample list · 248 addresses</p>
        </div>
        <span className={styles.chip}>Sample data</span>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Checked</span>
          <span className={styles.statValue}>248</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Ready to send</span>
          <span className={cx(styles.statValue, styles.statOk)}>231</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Flagged</span>
          <span className={cx(styles.statValue, styles.statWarn)}>17</span>
        </div>
      </div>

      <div className={styles.table} role="presentation">
        <div className={cx(styles.tRow, styles.tHead)}>
          <span>Address</span>
          <span>Result</span>
          <span className={styles.colSignal}>Signal</span>
        </div>
        {validationRows.map((row) => (
          <div key={row.address} className={styles.tRow}>
            <span className={styles.tAddr}>{row.address}</span>
            <span className={cx(styles.pill, styles[row.tone])}>
              <span className={styles.pillDot} />
              {row.result}
            </span>
            <span className={cx(styles.tSignal, styles.colSignal)}>{row.signal}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. InboxReady — warm-up overview                                    */
/* ------------------------------------------------------------------ */

const warmupBars = [12, 15, 19, 24, 27, 33, 38, 44, 49, 56, 63, 69, 76, 84];

function WarmupPreview() {
  return (
    <div>
      <div className={styles.mockHeader}>
        <div>
          <p className={styles.mockTitle}>Domain warm-up</p>
          <p className={styles.mockSub}>Sample plan · Day 14 of 21</p>
        </div>
        <span className={cx(styles.pill, styles.accent)}>
          <span className={styles.pillDot} />
          Ramping
        </span>
      </div>

      <div className={styles.chart}>
        <div className={styles.chartLegend}>
          <span>Daily volume</span>
          <span className={styles.chartHint}>Gradual increase · sample plan</span>
        </div>
        <div className={styles.bars}>
          {warmupBars.map((height, i) => (
            <span
              key={i}
              className={cx(styles.bar, i >= 11 && styles.barActive)}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className={styles.chartAxis}>
          <span>Day 1</span>
          <span>Day 7</span>
          <span>Day 14</span>
          <span>Day 21</span>
        </div>
      </div>

      <div className={styles.metaRow}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Today’s volume</span>
          <span className={styles.metaValue}>84 sends</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Placement check</span>
          <span className={styles.metaValue}>Inbox · sample</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Authentication</span>
          <span className={styles.metaValue}>SPF · DKIM · DMARC</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. MailTitan — relay overview                                       */
/* ------------------------------------------------------------------ */

function RelayPreview() {
  return (
    <div>
      <div className={styles.mockHeader}>
        <div>
          <p className={styles.mockTitle}>Relay overview</p>
          <p className={styles.mockSub}>Sample traffic · two sending streams</p>
        </div>
        <span className={styles.chip}>Sample data</span>
      </div>

      <div className={styles.relayFlow}>
        <div className={styles.flowNode}>
          <span className={styles.flowLabel}>Source</span>
          <span className={styles.flowName}>Application</span>
          <span className={styles.flowSub}>SMTP · API</span>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          →
        </span>
        <div className={cx(styles.flowNode, styles.flowNodePrimary)}>
          <span className={styles.flowLabel}>Relay</span>
          <span className={styles.flowName}>MailTitan</span>
          <span className={styles.flowSub}>Auth · routing · pools</span>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          →
        </span>
        <div className={styles.streamStack}>
          <div className={styles.streamRow}>
            <span className={cx(styles.streamDot, styles.streamDotOn)} />
            <span className={styles.streamText}>
              <span className={styles.streamName}>Transactional stream</span>
              <span className={styles.streamSub}>Primary pool · 1,204 queued</span>
            </span>
            <span className={cx(styles.pill, styles.ok)}>
              <span className={styles.pillDot} />
              Healthy
            </span>
          </div>
          <div className={styles.streamRow}>
            <span className={styles.streamDot} />
            <span className={styles.streamText}>
              <span className={styles.streamName}>Marketing stream</span>
              <span className={styles.streamSub}>Secondary pool · 318 queued</span>
            </span>
            <span className={cx(styles.pill, styles.warn)}>
              <span className={styles.pillDot} />
              Ramping
            </span>
          </div>
        </div>
      </div>

      <div className={styles.chipRow}>
        <span className={styles.monoChip}>DKIM configured</span>
        <span className={styles.monoChip}>SPF configured</span>
        <span className={styles.monoChip}>DMARC configured</span>
        <span className={styles.monoChip}>Bounce categories on</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. ClearBol — call overview                                         */
/* ------------------------------------------------------------------ */

const waveHeights = [22, 48, 70, 36, 86, 58, 30, 74, 92, 44, 64, 28, 52, 18];

function VoicePreview() {
  return (
    <div className={styles.voiceGrid}>
      <div className={styles.callCard}>
        <div className={styles.callTop}>
          <span className={styles.avatar}>CB</span>
          <span className={styles.callMeta}>
            <span className={styles.callName}>Renewal reminder</span>
            <span className={styles.callSub}>Outbound campaign · sample</span>
          </span>
        </div>
        <div className={styles.waveform}>
          {waveHeights.map((height, i) => (
            <span
              key={i}
              className={cx(styles.wave, i < 9 && styles.waveOn)}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className={styles.callFoot}>
          <span className={styles.langChip}>Hindi + English</span>
          <span className={styles.callTime}>01:42</span>
        </div>
      </div>

      <div className={styles.transcript}>
        <div className={cx(styles.bubble, styles.bubbleCustomer)}>
          <span className={styles.bubbleMeta}>Customer · 00:18</span>
          <span className={styles.bubbleText} lang="hi">
            मेरी पॉलिसी की रिन्यूअल डेट क्या है?
          </span>
          <span className={styles.bubbleTrans}>
            “When is my policy renewal due?”
          </span>
        </div>
        <div className={cx(styles.bubble, styles.bubbleAgent)}>
          <span className={styles.bubbleMeta}>ClearBol agent · 00:24</span>
          <span className={styles.bubbleText} lang="hi">
            आपकी पॉलिसी 12 जनवरी को रिन्यू होगी। क्या मैं आपको भुगतान लिंक भेज
            सकता हूँ?
          </span>
          <span className={styles.bubbleTrans}>
            “Your policy renews on 12 January. May I send you a payment link?”
          </span>
        </div>
        <div className={styles.outcomeRow}>
          <span>
            <span className={styles.outcomeLabel}>Outcome</span>
            Follow-up scheduled
          </span>
          <span>
            <span className={styles.outcomeLabel}>Sentiment</span>
            Positive
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Tasvam — audience overview                                      */
/* ------------------------------------------------------------------ */

const filters = [
  { key: "Region", value: "North India" },
  { key: "Activity", value: "Active in last 30 days" },
  { key: "Intent", value: "High" },
  { key: "Consent", value: "Marketing opt-in" },
];

const distributions = [
  { name: "North India", value: 46 },
  { name: "West India", value: 28 },
  { name: "South India", value: 18 },
  { name: "East India", value: 8 },
];

function AudiencePreview() {
  return (
    <div>
      <div className={styles.mockHeader}>
        <div>
          <p className={styles.mockTitle}>Audience builder</p>
          <p className={styles.mockSub}>Sample segment · sample records</p>
        </div>
        <span className={styles.chip}>Sample data</span>
      </div>

      <div className={styles.audienceGrid}>
        <div className={styles.filters}>
          <p className={styles.filtersTitle}>Rules</p>
          {filters.map((filter) => (
            <div key={filter.key} className={styles.filterRow}>
              <span className={styles.filterKey}>{filter.key}</span>
              <span className={styles.filterValue}>{filter.value}</span>
            </div>
          ))}
        </div>

        <div className={styles.audienceResult}>
          <p className={styles.resultLabel}>Matching contacts</p>
          <p className={styles.bigNumber}>2,140</p>
          <p className={styles.resultSub}>contacts in this sample segment</p>

          <div className={styles.distList}>
            {distributions.map((item) => (
              <div key={item.name} className={styles.distRow}>
                <div className={styles.distHead}>
                  <span>{item.name}</span>
                  <span className={styles.distVal}>{item.value}%</span>
                </div>
                <div className={styles.distTrack}>
                  <span
                    className={styles.distFill}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Fincapo — portfolio overview                                     */
/* ------------------------------------------------------------------ */

const portfolioRows = [
  { account: "Account ••4821", segment: "Retail · Personal loan", band: "Watch", action: "Collections call", tone: "warn" as const },
  { account: "Account ••1937", segment: "MSME · Working capital", band: "Stable", action: "Monitor", tone: "ok" as const },
  { account: "Account ••6504", segment: "Retail · Vehicle loan", band: "Review", action: "Early follow-up", tone: "bad" as const },
  { account: "Account ••7712", segment: "MSME · Equipment finance", band: "Stable", action: "Monitor", tone: "ok" as const },
];

function PortfolioPreview() {
  return (
    <div>
      <div className={styles.mockHeader}>
        <div>
          <p className={styles.mockTitle}>Portfolio overview</p>
          <p className={styles.mockSub}>Sample book · masked accounts</p>
        </div>
        <span className={styles.chip}>Sample data</span>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Accounts in view</span>
          <span className={styles.statValue}>1,240</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Early signals</span>
          <span className={cx(styles.statValue, styles.statWarn)}>38</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Follow-ups queued</span>
          <span className={styles.statValue}>112</span>
        </div>
      </div>

      <div className={styles.table}>
        <div className={cx(styles.tRow, styles.tHead, styles.tPortfolio)}>
          <span>Account</span>
          <span>Risk band</span>
          <span>Suggested next step</span>
        </div>
        {portfolioRows.map((row) => (
          <div key={row.account} className={cx(styles.tRow, styles.tPortfolio)}>
            <span className={styles.accountCell}>
              <span className={styles.tAddr}>{row.account}</span>
              <span className={styles.tSignal}>{row.segment}</span>
            </span>
            <span className={cx(styles.pill, styles[row.tone])}>
              <span className={styles.pillDot} />
              {row.band}
            </span>
            <span className={styles.tSignal}>{row.action}</span>
          </div>
        ))}
      </div>
      <p className={styles.disclaimerLine}>
        Sample accounts and values.
      </p>
    </div>
  );
}

const previewMap = {
  validation: ValidationPreview,
  warmup: WarmupPreview,
  relay: RelayPreview,
  voice: VoicePreview,
  audience: AudiencePreview,
  portfolio: PortfolioPreview,
} as const;

const previewSummary: Record<Product["preview"]["kind"], string> = {
  validation: "a sample list of email addresses with verification results and risk signals",
  warmup: "a sample sending schedule bar chart showing gradual warm-up volume",
  relay: "a sample relay flow moving mail from an application through MailTitan into transactional and marketing streams",
  voice: "a sample multilingual voice call transcript in Hindi with English translations",
  audience: "a sample audience rule builder producing a segment count and region breakdown",
  portfolio: "a sample portfolio table with masked accounts, risk bands and suggested next steps",
};

export function InterfacePreview({ product }: { product: Product }) {
  const Preview = previewMap[product.preview.kind];

  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <div className={styles.chrome}>
          <span className={styles.dots} aria-hidden="true">
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </span>
          <span className={styles.chromeTitle}>{product.name}</span>
          <span className={styles.chromeLabel}>{product.preview.label}</span>
          <span className={styles.chromeTag}>Illustrative</span>
        </div>

        <div className={styles.screen} aria-hidden="true">
          <Preview />
        </div>
      </div>

      <figcaption className={styles.caption}>
        <span className={styles.captionTag}>Sample</span>
        <span>
          {product.preview.caption}
          <span className="srOnly">
            {" "}
            The illustration shows {previewSummary[product.preview.kind]}.
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
