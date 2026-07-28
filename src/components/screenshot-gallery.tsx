import Image from "next/image";

const screenshots = [
  {
    title: "VS Code annotation",
    description: "Drop this into a coding session, callout and all.",
    src: "/vscode-screenshot.png",
  },
  {
    title: "PowerPoint presentation",
    description: "Highlight key points without changing windows.",
    src: "/powerpoint-screenshot.png",
  },
  {
    title: "Browser walkthrough",
    description: "Mark up UI details while presenting a live site.",
    src: "/browser-screenshot.png",
  },
];

export function ScreenshotGallery() {
  return (
    <section id="demo" className="mt-16 lg:mt-24">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
          Demo
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          Real workflows, captured in context.
        </h2>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {screenshots.map((shot) => (
          <article
            key={shot.title}
            className="overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white shadow-sm"
          >
            <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-zinc-300" />
                <span className="size-3 rounded-full bg-zinc-300" />
                <span className="size-3 rounded-full bg-amber-400" />
              </div>
            </div>

            <div className="p-4">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-zinc-200 bg-zinc-50">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span className="px-3 py-2">Live capture</span>
                  <span className="px-3 py-2">ScreenScribble demo</span>
                </div>
                <div className="relative h-[calc(100%-2rem)] border-t border-zinc-200 bg-white">
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 pb-4 pt-10">
                    <p className="text-sm font-medium text-white">{shot.title}</p>
                    <p className="mt-1 text-xs text-zinc-100">{shot.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}