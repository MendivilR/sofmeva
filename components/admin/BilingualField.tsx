"use client";
import { useId, useState } from "react";

type Errors = Record<string, string>;
export function Field({ label, name, value, error, long, onChange, hidden = false }: {
  label: string; name: string; value?: string | null; error?: string; long?: boolean;
  onChange?: (s: string) => void; hidden?: boolean;
}) {
  const id = useId();
  const props = { name, defaultValue: value ?? "", "aria-invalid": !!error, "aria-describedby": error ? id : undefined };
  return <div hidden={hidden}>
    <label>{label}
      {long ? <textarea {...props} rows={4} onChange={e => onChange?.(e.target.value)} /> :
        <input {...props} onChange={e => onChange?.(e.target.value)} />}
    </label>
    {error && <p role="alert" id={id} className="text-magenta-deep">{error}</p>}
  </div>;
}

export function BilingualField({ label, name, en, es, long, errors, onEdit }: {
  label: string; name: string; en?: string | null; es?: string | null; long?: boolean; errors: Errors;
  onEdit?: (en: string, es: string) => void;
}) {
  const [tab, setTab] = useState("en");
  const [texts, setTexts] = useState({ en: en ?? "", es: es ?? "" });
  return <div className="space-y-2">
    <div role="tablist" aria-label={label} className="flex items-center gap-2">
      {(["en", "es"] as const).map(lang => <button key={lang} type="button" role="tab"
        aria-selected={tab === lang} onClick={() => setTab(lang)}
        className="aria-selected:bg-ink aria-selected:text-white">
        {lang.toUpperCase()}{errors[name + "_" + lang] && " !"}
      </button>)}
      {texts.en.trim() && !texts.es.trim() && <span title="Missing Spanish translation" className="size-2 rounded-full bg-magenta" />}
    </div>
    {(["en", "es"] as const).map(lang => {
      const key = name + "_" + lang;
      return <Field key={key} name={key} label={label + " " + lang.toUpperCase()} value={texts[lang]}
        long={long} hidden={tab !== lang && !errors[key]} error={errors[key]} onChange={s => {
          const next = { ...texts, [lang]: s };
          setTexts(next);
          onEdit?.(next.en, next.es);
        }} />;
    })}
  </div>;
}
