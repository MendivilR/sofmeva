import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

type Query = Record<string, string | string[] | undefined>;

export default async function LoginPage({ searchParams }: { searchParams: Promise<Query> }) {
  const { error, reset, code, forgot } = await searchParams;
  const mode = reset === "1" ? "reset" : forgot === "1" ? "forgot" : "login";

  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <section className="w-full max-w-md rounded-card border-2 border-ink p-6 md:p-10">
        {error === "not-authorized" ? (
          <>
            <h1 className="mb-6 font-display text-3xl">Not authorized</h1>
            <Link className="underline" href="/admin/login">Back to login</Link>
          </>
        ) : (
          <LoginForm key={mode} mode={mode} code={typeof code === "string" ? code : ""} />
        )}
      </section>
    </main>
  );
}
