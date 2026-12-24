/** @format */

import Link from "next/link";

export default function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#11181c] ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#007a55] text-white">
        <svg
          className="h-4.5 w-4.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      </span>
      <span>Doctify</span>
    </Link>
  );
}
