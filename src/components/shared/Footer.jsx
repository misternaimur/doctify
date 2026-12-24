/** @format */

import Link from "next/link";
import Logo from "./Logo";

const footerColumns = [
  {
    title: "Patients",
    links: [
      { label: "Find a Doctor", href: "/doctors" },
      { label: "Specialties", href: "/specialties" },
      { label: "Book Appointment", href: "/book" },
      { label: "How It Works", href: "/how-it-works" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Doctify", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Patient Safety", href: "/safety" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200/80 bg-[#fafbfa]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Connecting patients with experienced physicians, transparent fees,
              and convenient appointment times—without phone queues.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#007a55]">
              <span
                className="h-2 w-2 rounded-full bg-[#007a55]"
                aria-hidden="true"
              />
              <span>Verified healthcare network</span>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerColumns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h2 className="text-sm font-semibold text-[#11181c]">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 transition-colors hover:text-[#11181c]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Extra Balance Column for 12-col grid */}
          <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Doctify. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#11181c]"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#11181c]"
            >
              Terms
            </Link>
            <Link
              href="/support"
              className="transition-colors hover:text-[#11181c]"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
