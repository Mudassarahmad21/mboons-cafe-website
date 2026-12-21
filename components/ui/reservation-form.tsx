"use client";

import { useState, useTransition } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { cafe } from "@/content/cafe";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";
import { reservationSchema, type ReservationInput } from "@/lib/schema";

type ReservationField = keyof ReservationInput;
type FieldErrors = Partial<Record<ReservationField, string>>;

const TIME_SLOTS = [
  { value: "12:30", label: "12:30 PM — Lunch" },
  { value: "14:00", label: "2:00 PM — Afternoon Coffee" },
  { value: "17:30", label: "5:30 PM — Evening Chai & Snacks" },
  { value: "19:30", label: "7:30 PM — Early Dinner" },
  { value: "21:00", label: "9:00 PM — Prime Dinner" },
  { value: "22:30", label: "10:30 PM — Late Dinner" },
  { value: "00:00", label: "12:00 AM — Midnight Seating" },
  { value: "01:00", label: "1:00 AM — Late Night" },
];

const initialValues: ReservationInput = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "20:00",
  partySize: 2,
  specialRequests: "",
};

export function ReservationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
    summary?: string;
  }>({ type: "idle", text: "" });
  const [isPending, startTransition] = useTransition();

  function updateField<K extends ReservationField>(
    key: K,
    value: ReservationInput[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (status.type !== "idle") setStatus({ type: "idle", text: "" });
  }

  function submitReservation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = reservationSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in values) {
          nextErrors[key as ReservationField] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus({
        type: "error",
        text: "Please check the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});
    startTransition(async () => {
      try {
        const response = await fetch("/api/reservations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });

        if (!response.ok) {
          const errBody = (await response.json().catch(() => null)) as {
            message?: string;
          } | null;
          setStatus({
            type: "error",
            text:
              errBody?.message ??
              "We could not submit your table request right now. Please try again or reach us on WhatsApp.",
          });
          return;
        }

        setStatus({
          type: "success",
          text: "Table request submitted — pending restaurant confirmation.",
          summary: `Requested for ${parsed.data.partySize} ${parsed.data.partySize === 1 ? "guest" : "guests"} on ${parsed.data.date} at ${parsed.data.time}. Our Gulberg team will confirm availability by phone or WhatsApp.`,
        });
        setValues(initialValues);
      } catch (error) {
        if (error instanceof TypeError) {
          setStatus({
            type: "error",
            text: "Network error while sending your request. Please check your connection or message us on WhatsApp.",
          });
          return;
        }
        throw error;
      }
    });
  }

  return (
    <form className="grid gap-5" onSubmit={submitReservation} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name *"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          error={errors.name}
          onChange={(event) => updateField("name", event.target.value)}
        />
        <Field
          label="Phone / WhatsApp *"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+92 300 0000000"
          value={values.phone}
          error={errors.phone}
          onChange={(event) => updateField("phone", event.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Email (optional)"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          hint="Optional, if you would like an email follow-up."
          value={values.email ?? ""}
          error={errors.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
        <SelectField
          label="Party size *"
          name="partySize"
          value={String(values.partySize)}
          error={errors.partySize}
          onChange={(event) =>
            updateField("partySize", Number(event.target.value))
          }
        >
          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((size) => (
            <option key={size} value={size}>
              {size} {size === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </SelectField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Preferred date *"
          name="date"
          type="date"
          value={values.date}
          error={errors.date}
          onChange={(event) => updateField("date", event.target.value)}
        />
        <Field
          label="Preferred time *"
          name="time"
          type="time"
          hint="Open daily 11:00 AM–2:00 AM"
          value={values.time}
          error={errors.time}
          onChange={(event) => updateField("time", event.target.value)}
        />
      </div>

      <div>
        <p className="text-brown-muted mb-2 text-xs font-semibold tracking-wider uppercase">
          Quick Seating Times
        </p>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot.value}
              type="button"
              onClick={() => updateField("time", slot.value)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
                values.time === slot.value
                  ? "border-brown bg-brown text-cream"
                  : "border-border bg-cream text-brown-muted hover:border-brown-muted hover:text-brown"
              }`}
            >
              {slot.label}
            </button>
          ))}
        </div>
      </div>

      <TextareaField
        label="Special requests (optional)"
        name="specialRequests"
        placeholder="Quiet corner for coffee, high chair, celebration note, or dietary preferences..."
        value={values.specialRequests ?? ""}
        error={errors.specialRequests}
        onChange={(event) => updateField("specialRequests", event.target.value)}
      />

      <div className="flex flex-wrap items-center gap-3.5 pt-1">
        <Button
          type="submit"
          variant="primary"
          disabled={isPending}
          className="px-7"
        >
          {isPending ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Sending Request...
            </>
          ) : (
            "Submit Table Request"
          )}
        </Button>

        <Button
          href={cafe.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          className="px-5"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Message on WhatsApp
        </Button>
      </div>

      {status.type !== "idle" ? (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
            status.type === "success"
              ? "border-baby-blue-deep bg-baby-blue/20 text-brown"
              : "border-red-300 bg-red-50 text-red-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2
              size={18}
              aria-hidden="true"
              className="text-brown mt-0.5 shrink-0"
            />
          ) : (
            <AlertCircle
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-red-700"
            />
          )}
          <div>
            <p className="font-semibold">{status.text}</p>
            {status.summary ? (
              <p className="text-brown-muted mt-1 leading-relaxed">
                {status.summary}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </form>
  );
}
