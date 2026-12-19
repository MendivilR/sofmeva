"use client";
import { useState } from "react";
export function PublishToggle({ name, label, initial }: { name: string; label: string; initial: boolean }) {
  const [checked, setChecked] = useState(initial);
  return <>
    <button type="button" role="switch" aria-checked={checked} aria-label={label}
      className="aria-checked:bg-lime" onClick={() => setChecked(!checked)}>
      {label} · {checked ? "On" : "Off"}
    </button>
    {checked && <input type="hidden" name={name} value="on" />}
  </>;
}
