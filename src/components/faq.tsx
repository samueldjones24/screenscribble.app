import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What platforms are supported?",
    answer:
      "Version 0.1 is focused on Windows. The desktop app is designed for native Windows workflows first.",
  },
  {
    question: "Does ScreenScribble record my screen?",
    answer:
      "No. ScreenScribble draws temporary annotations over the screen and removes them automatically after the configured timeout.",
  },
  {
    question: "Can I customise shortcuts?",
    answer:
      "Yes. Shortcuts, brushes, colours and timeout settings are intended to be configurable in the app.",
  },
  {
    question: "Do my drawings stay forever?",
    answer:
      "Not by default. Drawings auto-clear based on your timeout, but you can pause drawing to keep annotations visible for as long as needed and resume when ready.",
  },
  {
    question: "Why are my annotations missing when sharing screen?",
    answer:
      "ScreenScribble overlays your full desktop. To share annotations in screen-share mode, choose full-screen sharing. Tab-only or window-only sharing will not capture the overlay.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="mt-16 lg:mt-24">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
          FAQ
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl sm:leading-tight">
          Clear answers, no sales layer.
        </h2>
      </div>

      <div className="mt-8 grid gap-3">
        {questions.map((item) => (
          <details
            key={item.question}
            className="group rounded-[1.25rem] border border-zinc-200 bg-white p-5 shadow-sm transition-colors open:border-zinc-300"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
              <span>{item.question}</span>
              <ChevronDown className="size-4 shrink-0 text-zinc-400 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}