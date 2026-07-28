import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Demo", href: "/#demo" },
  { label: "FAQ", href: "/#faq" },
];

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.08),_transparent_30%),linear-gradient(to_bottom,_#ffffff,_#fbfbf8_30%,_#f7f7f4_100%)] text-zinc-950">
      <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="group inline-flex items-center gap-3">
            <Image
              src="/logo-mark.svg"
              alt="ScreenScribble logo"
              width={40}
              height={40}
              className="size-10 rounded-2xl transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight">
                ScreenScribble
              </span>
              <span className="text-xs text-zinc-500">Windows desktop app</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
        {children}
      </main>
    </div>
  );
}