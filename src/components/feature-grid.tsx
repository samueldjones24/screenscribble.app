import { Eraser, Gauge, Layers3, SlidersHorizontal } from "lucide-react";

const features = [
  {
    icon: Layers3,
    title: "Instant Drawing",
    description: "Draw over any application.",
  },
  {
    icon: Eraser,
    title: "Automatic Cleanup",
    description:
      "Your drawings auto-clear, or stay visible while paused.",
  },
  {
    icon: Gauge,
    title: "Lightweight",
    description: "Lives quietly in your system tray.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customisable",
    description:
      "Choose your own colours, brushes, shortcuts and timeout.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="mt-16 lg:mt-24">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
          Features
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl sm:leading-tight">
          A focused tool for moments when a cursor is not enough.
        </h2>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className="group rounded-[1.5rem] border border-zinc-200 bg-white p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-zinc-300"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 transition-colors group-hover:bg-amber-100">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {feature.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}