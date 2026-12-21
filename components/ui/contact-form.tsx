"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";
import { contactInquirySchema, type ContactInquiryInput } from "@/lib/schema";

type FormField = keyof ContactInquiryInput;
type FieldErrors = Partial<Record<FormField, string>>;

export function ContactForm({
  mode = "contact",
}: {
  mode?: "contact" | "freelance";
}) {
  const isFreelance = mode === "freelance";

  const defaultValues: ContactInquiryInput = {
    kind: mode,
    name: "",
    email: "",
    phone: "",
    subject: isFreelance ? "Restaurant / Business Website" : "General Question",
    budgetRange: isFreelance ? "Flexible / To Discuss" : "",
    message: "",
  };

  const [values, setValues] = useState<ContactInquiryInput>(defaultValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
    note?: string;
  }>({ type: "idle", text: "" });
  const [isPending, startTransition] = useTransition();

  function updateField<K extends FormField>(
    key: K,
    value: ContactInquiryInput[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (status.type !== "idle") setStatus({ type: "idle", text: "" });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactInquirySchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in values) {
          nextErrors[key as FormField] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus({
        type: "error",
        text: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setErrors({});
    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });

        if (!response.ok) {
          setStatus({
            type: "error",
            text: "Message could not be logged right now. Please use direct email or WhatsApp below.",
          });
          return;
        }

        setStatus({
          type: "success",
          text: isFreelance
            ? "Project inquiry received."
            : "Message received by MB'OONs.",
          note: isFreelance
            ? "This inquiry endpoint validates and logs your brief on the server. For immediate replies, please also message Malik Mudassar Ahmad on WhatsApp or email."
            : "Your message was validated and logged. For urgent table requests or same-day orders, please call or WhatsApp +923049750253.",
        });
        setValues(defaultValues);
      } catch (error) {
        if (error instanceof TypeError) {
          setStatus({
            type: "error",
            text: "Network error sending your message. Please reach out via email or WhatsApp.",
          });
          return;
        }
        throw error;
      }
    });
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={isFreelance ? "Your name *" : "Name *"}
          name="name"
          autoComplete="name"
          placeholder="Your full name"
          value={values.name}
          error={errors.name}
          onChange={(e) => updateField("name", e.target.value)}
        />
        <Field
          label="Email *"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          error={errors.email}
          onChange={(e) => updateField("email", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label={isFreelance ? "Project type *" : "Topic *"}
          name="subject"
          value={values.subject}
          error={errors.subject}
          onChange={(e) => updateField("subject", e.target.value)}
        >
          {isFreelance ? (
            <>
              <option value="Restaurant / Business Website">
                Restaurant / Business Website
              </option>
              <option value="React / Next.js Frontend">
                React / Next.js Frontend
              </option>
              <option value="MERN Stack Application">
                MERN Stack Application
              </option>
              <option value="Landing Page / Website Redesign">
                Landing Page / Website Redesign
              </option>
              <option value="Dashboard / Admin Panel">
                Dashboard / Admin Panel
              </option>
              <option value="API Integration & Optimization">
                API Integration &amp; Optimization
              </option>
            </>
          ) : (
            <>
              <option value="General Question">General Question</option>
              <option value="Group Dining / Event">Group Dining / Event</option>
              <option value="Menu & Dietary Inquiry">
                Menu &amp; Dietary Inquiry
              </option>
              <option value="Feedback">Feedback</option>
            </>
          )}
        </SelectField>

        {isFreelance ? (
          <SelectField
            label="Budget range (optional)"
            name="budgetRange"
            value={values.budgetRange ?? ""}
            error={errors.budgetRange}
            onChange={(e) => updateField("budgetRange", e.target.value)}
          >
            <option value="Flexible / To Discuss">Flexible / To Discuss</option>
            <option value="Under $300">Under $300</option>
            <option value="$300 – $800">$300 – $800</option>
            <option value="$800 – $2,000">$800 – $2,000</option>
            <option value="$2,000+">$2,000+</option>
          </SelectField>
        ) : (
          <Field
            label="Phone (optional)"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+92 300 0000000"
            value={values.phone ?? ""}
            error={errors.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        )}
      </div>

      <TextareaField
        label={isFreelance ? "Project description *" : "Message *"}
        name="message"
        placeholder={
          isFreelance
            ? "Share your timeline, features needed, reference sites, or goals..."
            : "How can our Gulberg 2 cafe team help?"
        }
        value={values.message}
        error={errors.message}
        onChange={(e) => updateField("message", e.target.value)}
      />

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button
          type="submit"
          variant="primary"
          disabled={isPending}
          className="px-7"
        >
          {isPending ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              {isFreelance ? "Send Project Inquiry" : "Send Message"}
            </>
          )}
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
              className="mt-0.5 shrink-0"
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
            {status.note ? (
              <p className="text-brown-muted mt-1 leading-relaxed">
                {status.note}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </form>
  );
}
