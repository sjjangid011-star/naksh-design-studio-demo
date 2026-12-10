"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, ChevronDown } from "lucide-react";
import {
  BUDGET_RANGES,
  contactSchema,
  type ContactFormValues,
  PROPERTY_TYPES,
  SERVICE_OPTIONS,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/siteConfig";
import { trackEvent } from "@/lib/analytics";

const isStaticDemo = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

function ServiceParamSync({
  onDetect,
}: {
  onDetect: (service: (typeof SERVICE_OPTIONS)[number]) => void;
}) {
  const searchParams = useSearchParams();
  const rawService = searchParams.get("service");

  useEffect(() => {
    const matched = SERVICE_OPTIONS.find((opt) => opt === rawService);
    if (matched) {
      onDetect(matched);
    }
  }, [rawService, onDetect]);

  return null;
}

export function ContactForm({
  initialService,
}: {
  initialService?: (typeof SERVICE_OPTIONS)[number];
}) {
  const [showMore, setShowMore] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    getFieldState,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      service: initialService ?? "Not sure",
      propertyType: "",
      budgetRange: "",
      message: "",
      website: "",
    },
  });

  const handleParamService = useCallback(
    (service: (typeof SERVICE_OPTIONS)[number]) => {
      if (!getFieldState("service").isDirty) {
        setValue("service", service);
      }
    },
    [getFieldState, setValue]
  );

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    if (isStaticDemo) {
      if (values.website && values.website.length > 0) {
        setSubmitted(true);
        return;
      }
      trackEvent("form_submit", { service: values.service });
      setSubmitted(true);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setServerError(
          payload.error ||
            "Could not send your enquiry right now. Please try WhatsApp instead."
        );
        return;
      }

      trackEvent("form_submit", { service: values.service });
      setSubmitted(true);
    } catch {
      setServerError(
        "Network error while sending your enquiry. Please try again or reach us on WhatsApp."
      );
    }
  };

  if (submitted) {
    return (
      <div
        data-enquiry-form
        role="status"
        aria-live="polite"
        className="border border-line bg-paper-2 p-6 md:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-1 h-5 w-5 shrink-0 text-laterite"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-h3 font-medium text-ink">Enquiry received</h2>
            <p className="mt-2 text-body text-ink-2">
              {isStaticDemo
                ? "Demo preview: your enquiry details were validated locally. Static GitHub Pages hosting does not send email — please use WhatsApp below for live enquiries."
                : "Thank you. We have your contact details and project scope, and will reply by phone or WhatsApp during studio hours."}
            </p>
            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href={getWhatsAppUrl()} variant="whatsapp" external>
                Message on WhatsApp
              </Button>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setSubmitted(false);
                }}
                className="min-h-[48px] text-[16px] font-medium text-ink underline underline-offset-4"
              >
                Send another enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      data-enquiry-form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="scroll-mt-20 space-y-6 lg:scroll-mt-24"
    >
      <Suspense fallback={null}>
        <ServiceParamSync onDetect={handleParamService} />
      </Suspense>
      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {/* Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="block text-[14px] font-medium text-ink mb-2"
        >
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="h-[52px] w-full rounded-control border border-line bg-paper-2 px-4 text-[16px] text-ink placeholder:text-ink-2/70 focus:border-ink focus:outline-none"
          placeholder="Full name"
          {...register("name")}
        />
        {errors.name ? (
          <p
            id="contact-name-error"
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[14px] text-laterite"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.name.message}</span>
          </p>
        ) : null}
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="contact-phone"
          className="block text-[14px] font-medium text-ink mb-2"
        >
          Phone number
        </label>
        <div className="flex">
          <span
            aria-hidden="true"
            className="inline-flex h-[52px] items-center rounded-l-control border border-r-0 border-line bg-paper-2 px-4 text-[16px] font-medium text-ink-2 tabular-nums"
          >
            +91
          </span>
          <input
            id="contact-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={14}
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className="h-[52px] w-full rounded-r-control border border-line bg-paper-2 px-4 text-[16px] text-ink tabular-nums placeholder:text-ink-2/70 focus:border-ink focus:outline-none"
            placeholder="98000 00000"
            {...register("phone")}
          />
        </div>
        {errors.phone ? (
          <p
            id="contact-phone-error"
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[14px] text-laterite"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.phone.message}</span>
          </p>
        ) : null}
      </div>

      {/* City */}
      <div>
        <label
          htmlFor="contact-city"
          className="block text-[14px] font-medium text-ink mb-2"
        >
          City
        </label>
        <input
          id="contact-city"
          type="text"
          autoComplete="address-level2"
          required
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? "contact-city-error" : undefined}
          className="h-[52px] w-full rounded-control border border-line bg-paper-2 px-4 text-[16px] text-ink placeholder:text-ink-2/70 focus:border-ink focus:outline-none"
          placeholder="City and locality"
          {...register("city")}
        />
        {errors.city ? (
          <p
            id="contact-city-error"
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[14px] text-laterite"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.city.message}</span>
          </p>
        ) : null}
      </div>

      {/* Service segmented control */}
      <div>
        <span
          id="contact-service-label"
          className="block text-[14px] font-medium text-ink mb-2"
        >
          What are you looking for?
        </span>
        <Controller
          name="service"
          control={control}
          render={({ field }) => (
            <div
              role="radiogroup"
              aria-labelledby="contact-service-label"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {SERVICE_OPTIONS.map((option) => {
                const selected = field.value === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => field.onChange(option)}
                    className={`min-h-[48px] rounded-control border px-3 text-[15px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2 ${
                      selected
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-paper-2 text-ink hover:border-ink"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.service ? (
          <p
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-[14px] text-laterite"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.service.message}</span>
          </p>
        ) : null}
      </div>

      {/* Optional disclosure */}
      <div className="border-t border-line pt-4">
        <button
          type="button"
          aria-expanded={showMore}
          aria-controls="contact-more-details"
          onClick={() => setShowMore((prev) => !prev)}
          className="inline-flex min-h-[48px] items-center gap-2 text-[16px] font-medium text-ink underline underline-offset-4"
        >
          <span>Add more details</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${
              showMore ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {showMore ? (
          <div id="contact-more-details" className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="contact-property-type"
                className="block text-[14px] font-medium text-ink mb-2"
              >
                Property type (optional)
              </label>
              <select
                id="contact-property-type"
                className="h-[52px] w-full rounded-control border border-line bg-paper-2 px-4 text-[16px] text-ink focus:border-ink focus:outline-none"
                {...register("propertyType")}
              >
                <option value="">Select property type</option>
                {PROPERTY_TYPES.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-budget"
                className="block text-[14px] font-medium text-ink mb-2"
              >
                Approximate budget in ₹ (optional)
              </label>
              <select
                id="contact-budget"
                className="h-[52px] w-full rounded-control border border-line bg-paper-2 px-4 text-[16px] text-ink tabular-nums focus:border-ink focus:outline-none"
                {...register("budgetRange")}
              >
                <option value="">Select budget range</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[14px] font-medium text-ink mb-2"
              >
                Floor plan size, possession timeline, or notes (optional)
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="w-full rounded-control border border-line bg-paper-2 p-4 text-[16px] text-ink placeholder:text-ink-2/70 focus:border-ink focus:outline-none"
                placeholder="Example: 3BHK apartment, 1,450 sq ft, handover expected in 2 months."
                {...register("message")}
              />
            </div>
          </div>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2 border border-laterite bg-paper-2 p-4 text-[15px] text-laterite"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "Sending enquiry…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
