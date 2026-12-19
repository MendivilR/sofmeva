"use client";

import dynamic from "next/dynamic";

export const ReelsWall = dynamic(() => import("./ReelsWall").then(mod => mod.ReelsWall), {
  ssr: true,
  loading: () => <div aria-hidden="true" className="h-[calc(21rem+min(128vw,35.56rem))]" />,
});

export const Testimonials = dynamic(() => import("./Testimonials").then(mod => mod.Testimonials), {
  ssr: true,
  loading: () => <div aria-hidden="true" className="h-[40rem] bg-magenta md:h-[44rem]" />,
});

export const ContactForm = dynamic(() => import("./ContactForm").then(mod => mod.ContactForm), {
  ssr: true,
  loading: () => <div aria-hidden="true" className="h-[54rem] sm:h-[44rem]" />,
});

export const VideoDialog = dynamic(() => import("../ui/VideoDialog").then(mod => mod.VideoDialog), {
  ssr: true,
  loading: () => <span aria-hidden="true" className="mt-6 ml-2 inline-block h-12 w-40" />,
});
