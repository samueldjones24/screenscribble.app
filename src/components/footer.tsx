import Link from "next/link";

const footerLinks = [
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-zinc-200 pt-8 lg:mt-24">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              {link.label}
            </Link>
          ))}
          <span className="text-zinc-300">|</span>
          <span className="font-medium text-zinc-700">Version 0.1</span>
          <span className="text-zinc-300">|</span>
          <span>© {year} ScreenScribble</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-zinc-500">
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-2">
            Windows Support
          </span>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-amber-700">
            Available Now
          </span>
        </div>
      </div>
    </footer>
  );
}