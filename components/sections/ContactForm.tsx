"use client";

import { useEffect, useState } from "react";
import { Controller, useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { useTranslations } from "next-intl";
import { contactTimestamp, submitContact } from "@/lib/actions/contact";
import {
  contactSchema, fieldErrors, fields, type ContactInput, type ContactResult, type Field,
} from "@/lib/validation";

type Props = { locale: ContactInput["locale"]; services: { slug: string; title: string }[] };

function resolverFor(slugs: string[]): Resolver<ContactInput> {
  const schema = contactSchema(slugs);
  return values => {
    const parsed = schema.safeParse(values);
    if (parsed.success) return { values: parsed.data, errors: {} };
    const codes = fieldErrors(parsed.error);
    const errors: FieldErrors<ContactInput> = {};
    for (const key of fields) {
      if (codes[key]) errors[key] = { type: codes[key] };
    }
    return { values: {}, errors };
  };
}

const controlStyle = "mt-2 w-full rounded-card border border-cream/50 bg-ink p-3 text-cream";
const defaults = { name: "", email: "", company: "", message: "", website: "", renderedAt: "" };

export function ContactForm({ locale, services }: Props) {
  const t = useTranslations("form");
  const [status, setStatus] = useState<ContactResult["status"] | null>(null);
  const { register, control, handleSubmit, setError, setValue, reset, formState: { errors, isSubmitting } } =
    useForm<ContactInput>({
      defaultValues: { ...defaults, locale, inquiry_type: "project", services: [] },
      resolver: resolverFor(services.map(service => service.slug)),
    });

  useEffect(() => {
    let active = true;
    contactTimestamp().then(token => {
      if (!active) return;
      if (token) setValue("renderedAt", token);
      else setStatus("error");
    }).catch(() => {
      if (active) setStatus("error");
    });
    return () => { active = false; };
  }, [setValue]);

  async function send(values: ContactInput) {
    try {
      const result = await submitContact(values);
      for (const key of fields) {
        const code = result.fieldErrors?.[key];
        if (code) setError(key, { type: code });
      }
      if (result.status === "success") {
        reset({ ...defaults, renderedAt: values.renderedAt, locale, inquiry_type: "project", services: [] });
      }
      setStatus(result.status);
    } catch {
      setStatus("error");
    }
  }

  function aria(key: Field) {
    return {
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `error-${key}` : undefined,
    };
  }

  function hint(key: Field) {
    const code = errors[key]?.type;
    return code && <span className="mt-1 block text-sm font-bold" id={`error-${key}`}>{t(`err.${code}`)}</span>;
  }

  return (
    <form noValidate onSubmit={handleSubmit(send, () => setStatus("error"))}
      className="grid content-start gap-6 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-cream">
      <input type="hidden" {...register("renderedAt")} />
      <input type="hidden" {...register("locale")} />
      <input className="absolute -left-[10000px]" aria-hidden="true" tabIndex={-1} autoComplete="off"
        {...register("website")} />
      <div className="grid gap-6 sm:grid-cols-2">
        {(["name", "email", "company"] as const).map(key => (
          <div key={key}>
            <label htmlFor={`contact-${key}`}>{t(key)}</label>
            <input id={`contact-${key}`} className={controlStyle} type={key === "email" ? "email" : "text"}
              autoComplete={key === "company" ? "organization" : key} required={key !== "company"}
              maxLength={key === "company" ? 120 : key === "name" ? 80 : undefined}
              {...register(key)} {...aria(key)} />
            {hint(key)}
          </div>
        ))}
        <div>
          <label htmlFor="contact-type">{t("type.label")}</label>
          <select id="contact-type" className={controlStyle} {...register("inquiry_type")} {...aria("inquiry_type")}>
            {(["project", "job", "other"] as const).map(type => (
              <option key={type} value={type}>{t(`type.${type}`)}</option>
            ))}
          </select>
          {hint("inquiry_type")}
        </div>
      </div>
      {services.length > 0 && (
        <fieldset>
          <legend>{t("services")}</legend>
          <Controller name="services" control={control} render={({ field }) => (
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
              {services.map(({ slug, title }, index) => (
                <label key={slug} className="flex items-center gap-2">
                  <input type="checkbox" className="size-5 accent-cream" value={slug} name={field.name}
                    ref={index === 0 ? field.ref : undefined} onBlur={field.onBlur}
                    checked={field.value.includes(slug)} {...aria("services")}
                    onChange={event => field.onChange(event.target.checked
                      ? [...field.value, slug] : field.value.filter(value => value !== slug))} />
                  {title}
                </label>
              ))}
            </div>
          )} />
          {hint("services")}
        </fieldset>
      )}
      <div>
        <label htmlFor="contact-message">{t("message")}</label>
        <textarea id="contact-message" className={controlStyle} required rows={5} maxLength={5000}
          {...register("message")} {...aria("message")} />
        {hint("message")}
      </div>
      <button type="submit" disabled={isSubmitting}
        className="justify-self-start rounded-pill bg-cream px-7 py-4 font-bold text-ink disabled:opacity-60">
        {t(isSubmitting ? "sending" : "submit")}
      </button>
      <p aria-live="polite" className="min-h-6">{isSubmitting ? t("sending") : status && t(status)}</p>
    </form>
  );
}
