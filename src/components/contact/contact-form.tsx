"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import buttonStyles from "@/components/ui/button.module.css";
import { ArrowRight, Check, ChevronDown } from "@/components/ui/icons";
import {
  contactFieldNames,
  contactLimits,
  contactProductOptions,
  contactSchema,
  contactTopics,
  toContactFieldErrors,
  type ContactFieldErrors,
  type ContactFieldName,
  type ContactResponse,
  type ContactSuccess,
} from "@/lib/contact";
import { site } from "@/lib/site";
import styles from "./contact-form.module.css";

type Status = "idle" | "submitting" | "prepared" | "error";
type CopyState = "idle" | "copied" | "failed";

function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  const value = (key: string) => {
    const entry = data.get(key);
    return typeof entry === "string" ? entry : "";
  };

  return {
    name: value("name"),
    email: value("email"),
    company: value("company"),
    topic: value("topic"),
    product: value("product"),
    message: value("message"),
    website: value("website"),
  };
}

export function ContactForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const preparedHeadingRef = useRef<HTMLHeadingElement>(null);
  const focusAfterEditRef = useRef(false);

  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<ContactSuccess | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const fieldId = (field: ContactFieldName) => `${uid}-${field}`;
  const errorId = (field: ContactFieldName) => `${uid}-${field}-error`;
  const describedBy = (field: ContactFieldName, helper?: boolean) => {
    const ids = [helper ? `${uid}-${field}-help` : null, fieldErrors[field] ? errorId(field) : null].filter(Boolean);
    return ids.length > 0 ? ids.join(" ") : undefined;
  };

  const isPrepared = status === "prepared" && prepared !== null;
  const isSubmitting = status === "submitting";

  useEffect(() => {
    if (isPrepared) {
      preparedHeadingRef.current?.focus();
      return;
    }

    if (focusAfterEditRef.current) {
      focusAfterEditRef.current = false;
      messageRef.current?.focus();
    }
  }, [isPrepared]);

  function clearFieldError(field: ContactFieldName) {
    setFieldErrors((previous) => {
      if (!(field in previous)) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setFormError(null);
    setCopyState("idle");

    const parsed = contactSchema.safeParse(readForm(form));
    if (!parsed.success) {
      const errors = toContactFieldErrors(parsed.error);
      setFieldErrors(errors);
      setFormError("A few details need attention before the message can be prepared.");
      setStatus("idle");

      const firstInvalid = contactFieldNames.find(
        (field) => field !== "website" && errors[field],
      );
      if (firstInvalid) {
        const control = form.elements.namedItem(firstInvalid);
        if (control instanceof HTMLElement) control.focus();
      }
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json().catch(() => null)) as ContactResponse | null;

      if (payload && payload.ok) {
        setPrepared(payload);
        setStatus("prepared");
        return;
      }

      const message =
        payload && !payload.ok
          ? payload.error
          : `We couldn’t prepare your message. Please try again, or email ${site.email} directly.`;
      if (payload && !payload.ok && payload.fieldErrors) {
        setFieldErrors(payload.fieldErrors);
      }
      setFormError(message);
      setStatus("error");
    } catch {
      setFormError(
        `Couldn’t reach the server. Check your connection and try again, or email ${site.email} directly.`,
      );
      setStatus("error");
    }
  }

  function handleEdit() {
    focusAfterEditRef.current = true;
    setFormError(null);
    setStatus("idle");
  }

  async function handleCopy() {
    if (!prepared) return;
    const text = `${prepared.subject}\n\n${prepared.body}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <div className={styles.wrap}>
      {/* ---------------- Form ---------------- */}
      <form
        ref={formRef}
        className={styles.formCard}
        onSubmit={handleSubmit}
        onChange={(event) => {
          const target = event.target as unknown as {
            name?: string;
          };
          const field = target.name as ContactFieldName;
          if (contactFieldNames.includes(field)) {
            clearFieldError(field);
          }
        }}
        hidden={isPrepared}
        aria-busy={isSubmitting}
        noValidate
      >
        <div className={styles.formHead}>
          <p className={styles.stepLabel}>
            <span className={styles.stepNum}>01</span>
            Compose
          </p>
          <h2 className={styles.formTitle}>What would you like to discuss?</h2>
          <p className={styles.formIntro}>
            Fields marked <span className={styles.requiredMark}>*</span> are
            required. We validate your note on the server and hand it back as a
            ready-to-send email.
          </p>
        </div>

        {formError ? (
          <div className={styles.errorSummary} role="alert">
            <span className={styles.errorMark} aria-hidden="true">
              !
            </span>
            <p>{formError}</p>
          </div>
        ) : null}

        <div className={styles.fields}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor={fieldId("name")} className={styles.label}>
                Name <span className={styles.requiredMark}>*</span>
              </label>
              <input
                id={fieldId("name")}
                name="name"
                type="text"
                className={`${styles.input} ${fieldErrors.name ? styles.inputInvalid : ""}`}
                placeholder="Your full name"
                autoComplete="name"
                maxLength={contactLimits.nameMax}
                required
                aria-invalid={fieldErrors.name ? true : undefined}
                aria-describedby={describedBy("name")}
              />
              {fieldErrors.name ? (
                <p id={errorId("name")} className={styles.fieldError}>
                  {fieldErrors.name}
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label htmlFor={fieldId("email")} className={styles.label}>
                Email <span className={styles.requiredMark}>*</span>
              </label>
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                inputMode="email"
                className={`${styles.input} ${fieldErrors.email ? styles.inputInvalid : ""}`}
                placeholder="you@company.com"
                autoComplete="email"
                maxLength={contactLimits.emailMax}
                required
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={describedBy("email")}
              />
              {fieldErrors.email ? (
                <p id={errorId("email")} className={styles.fieldError}>
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor={fieldId("company")} className={styles.label}>
                Company{" "}
                <span className={styles.optional}>optional</span>
              </label>
              <input
                id={fieldId("company")}
                name="company"
                type="text"
                className={`${styles.input} ${fieldErrors.company ? styles.inputInvalid : ""}`}
                placeholder="Organisation name"
                autoComplete="organization"
                maxLength={contactLimits.companyMax}
                aria-invalid={fieldErrors.company ? true : undefined}
                aria-describedby={describedBy("company")}
              />
              {fieldErrors.company ? (
                <p id={errorId("company")} className={styles.fieldError}>
                  {fieldErrors.company}
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label htmlFor={fieldId("topic")} className={styles.label}>
                Topic <span className={styles.requiredMark}>*</span>
              </label>
              <div className={styles.selectWrap}>
                <select
                  id={fieldId("topic")}
                  name="topic"
                  className={`${styles.input} ${styles.select} ${
                    fieldErrors.topic ? styles.inputInvalid : ""
                  }`}
                  defaultValue={contactTopics[0]}
                  aria-invalid={fieldErrors.topic ? true : undefined}
                  aria-describedby={describedBy("topic")}
                >
                  {contactTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                <ChevronDown className={styles.selectIcon} />
              </div>
              {fieldErrors.topic ? (
                <p id={errorId("topic")} className={styles.fieldError}>
                  {fieldErrors.topic}
                </p>
              ) : null}
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor={fieldId("product")} className={styles.label}>
              Product of interest <span className={styles.optional}>optional</span>
            </label>
            <div className={styles.selectWrap}>
              <select
                id={fieldId("product")}
                name="product"
                className={`${styles.input} ${styles.select} ${
                  fieldErrors.product ? styles.inputInvalid : ""
                }`}
                defaultValue=""
                aria-invalid={fieldErrors.product ? true : undefined}
                aria-describedby={describedBy("product", true)}
              >
                {contactProductOptions.map((option) => (
                  <option key={option || "general"} value={option}>
                    {option || "Not product-specific"}
                  </option>
                ))}
              </select>
              <ChevronDown className={styles.selectIcon} />
            </div>
            <p id={`${uid}-product-help`} className={styles.help}>
              Helpful if your question concerns one product in the portfolio.
            </p>
            {fieldErrors.product ? (
              <p id={errorId("product")} className={styles.fieldError}>
                {fieldErrors.product}
              </p>
            ) : null}
          </div>

          <div className={styles.field}>
            <label htmlFor={fieldId("message")} className={styles.label}>
              Message <span className={styles.requiredMark}>*</span>
            </label>
            <textarea
              ref={messageRef}
              id={fieldId("message")}
              name="message"
              rows={7}
              data-lenis-prevent=""
              className={`${styles.input} ${styles.textarea} ${
                fieldErrors.message ? styles.inputInvalid : ""
              }`}
              placeholder="What are you trying to solve? Share the systems you already run and what a good outcome looks like."
              maxLength={contactLimits.messageMax}
              required
              aria-invalid={fieldErrors.message ? true : undefined}
              aria-describedby={describedBy("message", true)}
            />
            <p id={`${uid}-message-help`} className={styles.help}>
              Plain text only · at least {contactLimits.messageMin} characters
            </p>
            {fieldErrors.message ? (
              <p id={errorId("message")} className={styles.fieldError}>
                {fieldErrors.message}
              </p>
            ) : null}
          </div>

          {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor={fieldId("website")}>Leave this field empty</label>
            <input
              id={fieldId("website")}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <Button type="submit" size="lg" withArrow disabled={isSubmitting}>
            {isSubmitting ? "Preparing…" : "Prepare message"}
          </Button>
          <p className={styles.formNote}>
            Nothing is sent or stored — your message is prepared for your own
            email app.
          </p>
        </div>
      </form>

      {/* ---------------- Prepared message ---------------- */}
      {isPrepared ? (
        <section
          className={styles.prepared}
          aria-labelledby={`${uid}-prepared-heading`}
        >
          <div className={styles.preparedHead}>
            <p className={styles.stepLabel}>
              <span className={styles.stepNum}>02</span>
              Review &amp; send
            </p>
            <h2
              ref={preparedHeadingRef}
              id={`${uid}-prepared-heading`}
              className={styles.preparedTitle}
              tabIndex={-1}
            >
              Your message is ready.
            </h2>
            <p className={styles.preparedText}>
              We checked your note and composed an email to{" "}
              <strong>{prepared.to}</strong>. Open it in your mail app to review
              and send, or copy it into the email service you use.
            </p>
          </div>

          <div className={styles.preparedActions}>
            <a
              href={prepared.mailto}
              className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}
            >
              <span>Open in email app</span>
              <ArrowRight className={buttonStyles.arrow} />
            </a>
            <button
              type="button"
              className={`${buttonStyles.button} ${buttonStyles.secondary} ${buttonStyles.lg}`}
              onClick={handleCopy}
            >
              <span>{copyState === "copied" ? "Copied" : "Copy message"}</span>
              {copyState === "copied" ? <Check size={16} /> : null}
            </button>
          </div>

          <p className={styles.copyStatus} role="status" aria-live="polite">
            {copyState === "copied"
              ? "Copied the subject line and full message to your clipboard."
              : copyState === "failed"
                ? "Your browser blocked automatic copying. Select the text below and copy it manually."
                : ""}
          </p>

          <div className={styles.envelope}>
            <dl className={styles.envelopeMeta}>
              <div className={styles.envelopeRow}>
                <dt>To</dt>
                <dd>{prepared.to}</dd>
              </div>
              <div className={styles.envelopeRow}>
                <dt>Subject</dt>
                <dd>{prepared.subject}</dd>
              </div>
            </dl>
            <div className={styles.envelopeBody}>
              <p className={styles.envelopeLabel}>Message</p>
              <pre className={styles.envelopeText}>{prepared.body}</pre>
            </div>
          </div>

          <p className={styles.preparedNote}>
            Nothing has been sent by this site. If your mail app does not open,
            email {prepared.to} directly and paste the message above.
          </p>

          <button type="button" className={styles.editLink} onClick={handleEdit}>
            <span className={styles.editArrow} aria-hidden="true">
              ←
            </span>
            Edit message
          </button>
        </section>
      ) : null}
    </div>
  );
}
