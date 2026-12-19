import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return <section className="mx-auto max-w-5xl space-y-6 text-ink
    [&_h1]:text-3xl [&_h2]:text-xl [&_h1]:font-bold [&_h2]:font-bold
    [&_button]:cursor-pointer [&_button]:rounded-full [&_button]:border [&_button]:px-4 [&_button]:py-2
    [&_button:disabled]:opacity-50 [&_a]:underline [&_label]:block
    [&_:is(input:not([type=checkbox]),textarea,select)]:block
    [&_:is(input:not([type=checkbox]),textarea,select)]:w-full
    [&_:is(input,textarea,select)]:rounded-lg [&_:is(input,textarea,select)]:border
    [&_:is(input,textarea,select)]:bg-white [&_:is(input,textarea,select)]:p-2
    [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-magenta-deep">
    {children}
  </section>;
}
