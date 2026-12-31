"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData, type ContactFormInput } from "@/lib/contact-validation";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import styles from "./ContactForm.module.css";

type ContactFormInputs = ContactFormData;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [deliveryMode, setDeliveryMode] = useState<"direct" | "mailto" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormInput, unknown, ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  function openMailto(data: ContactFormInputs) {
    const subject = encodeURIComponent("Portfolio contact");
    const body = encodeURIComponent(`From: ${data.email}\n\n${data.message}`);
    window.location.assign(`mailto:brianbett756@gmail.com?subject=${subject}&body=${body}`);
  }

  async function onSubmit(data: ContactFormInputs) {
    setStatus("loading");
    setDeliveryMode(null);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const result: unknown = await res.json().catch(() => null);

      if (!res.ok) {
        if (isRecord(result) && result.fallback === "mailto") {
          openMailto(data);
          setDeliveryMode("mailto");
          setStatus("success");
          reset();
          return;
        }

        let errorMsg = "Failed to send message.";
        if (isRecord(result) && typeof result.error === "string") {
          errorMsg = result.error;
        } else if (isRecord(result) && Array.isArray(result.error)) {
          errorMsg = result.error
            .filter(isRecord)
            .map((issue) => issue.message)
            .filter((message): message is string => typeof message === "string")
            .join(" ");
        }

        setStatus("error");
        setError(errorMsg);
        return;
      }

      setDeliveryMode("direct");
      setStatus("success");
      reset();
    } catch (e: unknown) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "A network error occurred while sending your message.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
      <div className={styles.field}>
        <label htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
          className={`ui-input ${styles.input}`}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p id="email-error" className={styles.error}>
            {errors.email.message}
          </p>
        )}
      </div>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className={styles.field}>
        <label htmlFor="message">
          Notes
        </label>
        <textarea
          id="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className={`ui-input ${styles.input} ${styles.textarea}`}
          placeholder="Tell me what you want to build, improve, or automate."
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-status-error">
            {errors.message.message}
          </p>
        )}
      </div>
      <div className={styles.actions}>
        <button
          type="submit"
          disabled={status === "loading"}
          className={`ui-button ui-button-primary ${styles.submit}`}
        >
          <PaperAirplaneIcon className="h-4 w-4" aria-hidden="true" />
          {status === "loading" ? "Sending..." : "Send"}
        </button>
        <div className={styles.signal} data-status={status} data-delivery={deliveryMode ?? "none"} aria-hidden="true">
          <span>You</span>
          <span className={styles.signalTrack}><span className={styles.signalPacket} /></span>
          <span>{deliveryMode === "mailto" ? "Email draft" : "Brian"}</span>
        </div>
        {status === "loading" && <p className={styles.status} role="status">Sending your message…</p>}
        {status === "success" && (
          <p className={styles.status} role="status">
            {deliveryMode === "direct"
              ? "Message sent to brianbett756@gmail.com."
              : "Email draft prepared for brianbett756@gmail.com."}
          </p>
        )}
        {status === "error" && <p className={styles.error} role="alert">{error}</p>}
      </div>
    </form>
  );
}
