"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  SERVICE_OPTIONS,
  emptyQuote,
  validateQuote,
  type QuoteErrors,
  type QuoteRequest,
} from "@/lib/quote";

type Status = "idle" | "sending" | "sent" | "error";

type FieldProps = {
  name: keyof QuoteRequest;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  children: (a11y: {
    id: string;
    name: string;
    "aria-invalid"?: true;
    "aria-describedby"?: string;
  }) => React.ReactNode;
  className?: string;
};

function Field({ name, label, hint, optional, error, children, className }: FieldProps) {
  const id = `q-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${error ? "field--error" : ""} ${className ?? ""}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {optional ? <span className="field__optional"> (optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      ) : null}
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function QuoteForm({ initial }: { initial?: Partial<QuoteRequest> }) {
  const [values, setValues] = useState<QuoteRequest>({ ...emptyQuote, ...initial });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof QuoteRequest) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    // Clear a field's error as soon as the user edits it.
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])
    ) as QuoteRequest;
    const found = validateQuote(trimmed);
    setErrors(found);

    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`#q-${firstError}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      const data = (await res.json().catch(() => ({}))) as { errors?: QuoteErrors };
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      setValues({ ...emptyQuote });
    } catch {
      setStatus("error");
    } finally {
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" ref={statusRef} tabIndex={-1} role="status">
        <h3>Thank you. Your request is with us.</h3>
        <p>
          We'll review the details and reply by email. If anything's urgent, call us. The number is
          alongside this form.
        </p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} className="quote-form" noValidate onSubmit={onSubmit} aria-describedby="quote-form-note">
      <p id="quote-form-note" className="quote-form__note">
        Fields marked (optional) can be left blank. Everything else helps us quote accurately.
      </p>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="quote-form__status">
        {status === "error" ? (
          <p className="alert alert--error">
            Something went wrong sending your request. Please try again, or email us directly.
          </p>
        ) : errorCount > 0 ? (
          <p className="alert alert--error">
            Please check {errorCount === 1 ? "one field" : `${errorCount} fields`} below.
          </p>
        ) : null}
      </div>

      <fieldset className="quote-form__group">
        <legend>Shipment</legend>

        <div className="field field--full">
          <fieldset
            className={`segmented ${errors.service ? "field--error" : ""}`}
            aria-describedby={errors.service ? "q-service-error" : undefined}
          >
            <legend className="field__label">Service</legend>
            <div className="segmented__options">
              {SERVICE_OPTIONS.map((opt, i) => (
                <label key={opt.value} className="segmented__option">
                  <input
                    type="radio"
                    name="service"
                    id={i === 0 ? "q-service" : undefined}
                    value={opt.value}
                    checked={values.service === opt.value}
                    onChange={set("service")}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
            {errors.service ? (
              <p id="q-service-error" className="field__error">
                {errors.service}
              </p>
            ) : null}
          </fieldset>
        </div>

        <Field name="origin" label="From" hint="City or airport/port of origin" error={errors.origin}>
          {(a) => <input {...a} type="text" autoComplete="off" value={values.origin} onChange={set("origin")} />}
        </Field>
        <Field name="destination" label="To" hint="City or airport/port of destination" error={errors.destination}>
          {(a) => (
            <input {...a} type="text" autoComplete="off" value={values.destination} onChange={set("destination")} />
          )}
        </Field>
        <Field
          name="cargo"
          label="What's being shipped"
          hint="Type of goods, number of pieces, packaging"
          error={errors.cargo}
          className="field--full"
        >
          {(a) => <textarea {...a} rows={3} value={values.cargo} onChange={set("cargo")} />}
        </Field>
        <Field name="weight" label="Approx. weight and dimensions" optional error={errors.weight}>
          {(a) => (
            <input {...a} type="text" placeholder="e.g. 240 kg, 2 pallets" value={values.weight} onChange={set("weight")} />
          )}
        </Field>
        <Field name="readyDate" label="Ready to ship" optional error={errors.readyDate}>
          {(a) => <input {...a} type="date" value={values.readyDate} onChange={set("readyDate")} />}
        </Field>
      </fieldset>

      <fieldset className="quote-form__group">
        <legend>Your details</legend>
        <Field name="name" label="Name" error={errors.name}>
          {(a) => <input {...a} type="text" autoComplete="name" value={values.name} onChange={set("name")} />}
        </Field>
        <Field name="company" label="Company" optional error={errors.company}>
          {(a) => (
            <input {...a} type="text" autoComplete="organization" value={values.company} onChange={set("company")} />
          )}
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          {(a) => <input {...a} type="email" autoComplete="email" value={values.email} onChange={set("email")} />}
        </Field>
        <Field name="phone" label="Phone" optional error={errors.phone}>
          {(a) => <input {...a} type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} />}
        </Field>
        <Field name="message" label="Anything else we should know" optional error={errors.message} className="field--full">
          {(a) => <textarea {...a} rows={3} value={values.message} onChange={set("message")} />}
        </Field>
      </fieldset>

      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>

      <div className="quote-form__actions">
        <button type="submit" className="btn btn--accent btn--lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send quote request"}
        </button>
        <p className="quote-form__privacy">
          We use these details only to reply to your request. See our <Link href="/privacy">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
}
