/** @format */

import Link from "next/link";
import DnaHelix from "./DnaHelix";

export default function HeroSection() {
  return (
    <section className="w-full bg-[#fafbfa]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column */}
          <div className="lg:col-span-6">
            {/* Eyebrow Badge */}
            <div className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#007a55]">
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>Your Health, Our Priority</span>
            </div>

            {/* Main Headline */}
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#11181c] sm:text-5xl lg:text-[56px]">
              Find the Right Doctor. Get the Care You Deserve.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover experienced physicians across medical specialties,
              compare transparent consultation fees, and book an appointment
              time that fits your day—without phone queues or guesswork.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007a55] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#006345] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007a55]"
              >
                <span>Find a Doctor</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#11181c] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                How It Works
              </Link>
            </div>

            {/* Trust Note */}
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-600">
              <svg
                className="h-4 w-4 shrink-0 text-[#007a55]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>
                Connecting patients with trusted healthcare professionals.
              </span>
            </div>
          </div>

          {/* Right Large Open DNA Column */}
          <div className="lg:col-span-6">
            <DnaHelix />
          </div>
        </div>
      </div>
    </section>
  );
}
