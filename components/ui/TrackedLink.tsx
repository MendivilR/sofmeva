"use client";

import { track } from "@vercel/analytics";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "onClick"> & {
  event: "cta_whatsapp" | "cta_sms" | "cta_email" | "resume_download";
};

export function TrackedLink({ event, ...props }: Props) {
  return <a {...props} onClick={() => track(event)} />;
}
