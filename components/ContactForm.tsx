"use client";

import { useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { buttonStyles } from "./Button";
import { useT } from "./LocaleProvider";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "loading" | "success" | "error";

const initialFields: Fields = { name: "", email: "", message: "" };

function validate(fields: Fields, t: (en: string, id: string) => string): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = t("Name must be at least 2 characters.", "Nama minimal 2 karakter.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = t("Enter a valid email address.", "Masukkan alamat email yang valid.");
  if (fields.message.trim().length < 10) errors.message = t("Message must be at least 10 characters.", "Pesan minimal 10 karakter.");
  return errors;
}

export function ContactForm() {
  const t = useT();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(Date.now());

  const updateField = (field: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "loading") setStatus("idle");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(fields, t);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback(t("Please check the form fields.", "Periksa kembali isian formulir."));
      return;
    }

    // Honeypot and a short minimum fill time reduce automated spam.
    if (honeypot || Date.now() - mountedAt.current < 3000) {
      setStatus("success");
      setFeedback(t("Thank you, your message has been received.", "Terima kasih, pesan Anda telah diterima."));
      form.reset();
      setFields(initialFields);
      return;
    }

    setStatus("loading");
    setFeedback(t("Sending message…", "Mengirim pesan…"));

    const body = new FormData();
    body.append("name", fields.name.trim());
    body.append("email", fields.email.trim());
    body.append("message", fields.message.trim());
    body.append("_subject", t(`Portfolio inquiry from ${fields.name.trim()}`, `Permintaan portfolio dari ${fields.name.trim()}`));
    body.append("_template", "table");
    body.append("_captcha", "false");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setFeedback(t("Message sent successfully. I will reply by email.", "Pesan berhasil dikirim. Saya akan membalas melalui email."));
      form.reset();
      setFields(initialFields);
    } catch {
      setStatus("error");
      setFeedback(t("Message not sent yet. Try again or contact me directly by email.", "Pesan belum terkirim. Coba lagi atau hubungi langsung melalui email."));
    }
  }

  const inputClasses = (field: keyof Fields) =>
    `focus-ring mt-2 min-h-11 w-full rounded-lg border bg-background px-3 py-2 text-text-primary placeholder:text-text-secondary ${
      errors[field] ? "border-error" : "border-border"
    }`;

  return (
    <form data-reveal onSubmit={handleSubmit} noValidate className="border-t border-border pt-6" aria-label={t("Contact form", "Formulir kontak")}>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">{t("Website", "Website")}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">{t("Name", "Nama")}</label>
          <input id="name" name="name" type="text" autoComplete="name" required value={fields.name} onChange={(event) => updateField("name", event.target.value)} className={inputClasses("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder={t("Your name", "Nama Anda")} />
          {errors.name ? <p id="name-error" className="mt-1 text-sm text-error">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={fields.email} onChange={(event) => updateField("email", event.target.value)} className={inputClasses("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} placeholder="nama@email.com" />
          {errors.email ? <p id="email-error" className="mt-1 text-sm text-error">{errors.email}</p> : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-medium">{t("Message", "Pesan")}</label>
        <textarea id="message" name="message" required rows={5} value={fields.message} onChange={(event) => updateField("message", event.target.value)} className={`${inputClasses("message")} min-h-32 resize-y`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} placeholder={t("Tell me about the opportunity or project you would like to discuss…", "Ceritakan peluang atau project yang ingin Anda diskusikan…")} />
        {errors.message ? <p id="message-error" className="mt-1 text-sm text-error">{errors.message}</p> : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "loading"} className={buttonStyles("primary", "w-full sm:w-auto")}>
          {status === "loading" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" /> : null}
          {status === "loading" ? t("Sending…", "Mengirim…") : t("Send message", "Kirim pesan")}
        </button>
        <p className="text-xs leading-5 text-text-secondary">{t("Sent through FormSubmit · no analytics cookies", "Dikirim melalui FormSubmit · tanpa cookie analytics")}</p>
      </div>

      <div aria-live="polite">
        {feedback ? (
          <p role={status === "error" ? "alert" : "status"} className={`feedback-enter mt-4 rounded-lg border p-3 text-sm ${status === "error" ? "border-error/40 bg-error/10 text-error" : "border-success/40 bg-success/10 text-success"}`}>
            {feedback}
          </p>
        ) : null}
      </div>
    </form>
  );
}
