"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPassword, resetPassword, signIn } from "@/lib/actions/auth";

const forms = {
  login: { title: "Admin", button: "Log in", action: signIn },
  forgot: { title: "Forgot password", button: "Send reset link", action: forgotPassword },
  reset: { title: "Set a new password", button: "Save password", action: resetPassword },
};
const field = "mt-1 block w-full rounded-card border-2 border-ink bg-cream p-3";

export function LoginForm({ mode, code }: { mode: keyof typeof forms; code: string }) {
  const { title, button, action } = forms[mode];
  const [message, submit, pending] = useActionState(action, "");
  const reset = mode === "reset";

  return (
    <>
      <h1 className="mb-6 font-display text-3xl">{title}</h1>
      <form action={submit} className="grid gap-5">
        {reset ? (
          <input type="hidden" name="code" value={code} />
        ) : (
          <label>
            Email
            <input className={field} name="email" type="email" autoComplete="email" required />
          </label>
        )}
        {mode !== "forgot" && (
          <label>
            {reset ? "New password" : "Password"}
            <input
              className={field}
              name="password"
              type="password"
              autoComplete={reset ? "new-password" : "current-password"}
              minLength={reset ? 8 : undefined}
              required
            />
          </label>
        )}
        <button
          disabled={pending}
          className="rounded-pill bg-lime px-6 py-3 font-bold text-ink hover:underline disabled:opacity-60"
        >
          {button}
        </button>
        <p role={mode === "forgot" ? "status" : "alert"} aria-live="polite">{message}</p>
      </form>
      {mode === "login" ? (
        <Link className="underline" href="/admin/login?forgot=1">Forgot password</Link>
      ) : (
        <Link className="underline" href="/admin/login">Back to login</Link>
      )}
    </>
  );
}
