import Image from "next/image";
import { ArrowRight, Clock3, PenTool, Sparkles } from "lucide-react";
import { Button } from "./button";

const heroHighlights = [
  {
    icon: PenTool,
    label: "Draw over any application",
  },
  {
    icon: Clock3,
    label: "Annotations disappear automatically",
  },
  {
    icon: Sparkles,
    label: "Built to stay out of the way",
  },
];

export function Hero() {
  return (
    <section className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-600 shadow-sm">
          <span className="size-2 rounded-full bg-amber-400" />
          Windows desktop app
        </div>

        <h1 className="mt-6 max-w-xl text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl lg:leading-[0.95]">
          Draw anywhere.
          <span className="block text-zinc-500">Leave nothing behind.</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-600 sm:text-xl">
          ScreenScribble lets you draw over any application during meetings,
          presentations, code reviews and screenshots. When you&apos;re finished,
          your annotations disappear automatically, so your desktop stays
          clean.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/download" className="gap-3 px-6 py-3.5">
            Download for Windows
          </Button>
          <Button
            href="/#features"
            variant="secondary"
            className="gap-2 px-6 py-3.5"
          >
            Explore Features
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {heroHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.label}
                className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-sm"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm leading-6 text-zinc-700">
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-3xl">
        <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.18),_transparent_45%)] blur-2xl" />
        <div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_24px_80px_rgba(17,17,17,0.08)]">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-zinc-300" />
              <span className="size-3 rounded-full bg-zinc-300" />
              <span className="size-3 rounded-full bg-amber-400" />
            </div>
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-500">
              Product demo
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden bg-zinc-50">
            <Image
              src="/screenscribble-demo.gif"
              alt="ScreenScribble product demo animation"
              fill
              priority
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 48vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}