"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, Input, Textarea } from "@/components/ui/primitives";
import type { Dictionary } from "@/lib/i18n";

interface ContactFormProps {
  copy: Dictionary["contactPage"];
}

export function ContactForm({ copy }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback("Nama minimal 2 karakter.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Format email tidak valid.");
      return;
    }

    if (message.trim().length < 10) {
      setStatus("error");
      setFeedback("Pesan minimal 10 karakter.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? copy.errorFallback);
        return;
      }

      setStatus("success");
      setFeedback(copy.successMessage);
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback(copy.errorFallback);
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-6 text-xl font-semibold text-foreground">
        {copy.formTitle}
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-foreground"
          >
            {copy.nameLabel}
          </label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            disabled={status === "loading"}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-foreground"
          >
            {copy.emailLabel}
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={150}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            disabled={status === "loading"}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-foreground"
          >
            {copy.messageLabel}
          </label>
          <Textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={copy.messagePlaceholder}
            disabled={status === "loading"}
          />
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={
              status === "success"
                ? "flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
                : "flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-700 dark:text-red-300"
            }
          >
            {status === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback}</span>
          </div>
        )}

        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full sm:w-auto"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{copy.submitting}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{copy.submitButton}</span>
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
