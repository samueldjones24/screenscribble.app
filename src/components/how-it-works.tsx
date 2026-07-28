import { ArrowDown, ArrowRight, MousePointer2 } from "lucide-react";
import { Fragment } from "react";

const steps = [
  {
    title: "Press",
    body: "Ctrl + Alt + D",
    description: "Switch into Draw Mode from anywhere.",
  },
  {
    title: "Draw naturally",
    body: "Use your mouse to annotate directly on the screen.",
    description: "No context switch, no separate canvas.",
  },
  {
    title: "Press again",
    body: "Ctrl + Alt + D",
    description: "Return to normal work immediately.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mt-16 lg:mt-24">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
          How it works
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl sm:leading-tight">
          Three steps, one shortcut.
        </h2>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
        {steps.map((step, index) => (
          <Fragment key={step.title}>
            <article
              className="flex h-full flex-col rounded-[1.5rem] border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between text-sm text-zinc-500">
                <span>Step {index + 1}</span>
                {index === 0 ? (
                  <MousePointer2 className="size-4 text-amber-500" />
                ) : (
                  <ArrowRight className="size-4 text-amber-500" />
                )}
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {step.description}
              </p>
              <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-950">
                {step.body}
              </div>
            </article>

            {index < steps.length - 1 ? (
              <div
                aria-hidden="true"
                className="flex items-center justify-center py-1 lg:py-0"
              >
                <ArrowRight className="hidden size-5 text-zinc-300 lg:block" />
                <ArrowDown className="size-5 text-zinc-300 lg:hidden" />
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>

      <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-600">
        Draw Mode can be toggled at any time, so you can sketch, pause and
        continue working without losing momentum.
      </p>
    </section>
  );
}