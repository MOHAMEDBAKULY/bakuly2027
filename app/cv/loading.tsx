import { Bone } from "@/components/skeleton";

const sections = [
  { title: "w-16", lines: 1, summary: true },
  { title: "w-28", lines: 8, summary: false },
  { title: "w-32", lines: 2, summary: false },
  { title: "w-14", lines: 3, summary: false },
  { title: "w-24", lines: 2, summary: false },
  { title: "w-36", lines: 5, summary: false },
  { title: "w-28", lines: 1, summary: false },
  { title: "w-20", lines: 1, summary: false },
  { title: "w-20", lines: 3, summary: false },
];

export default function Loading() {
  return (
    <div className="cv-page pb-16 pt-4 md:pt-6" aria-busy="true">
      <p className="sr-only">Loading CV</p>
      <article className="mx-auto max-w-[76ch] rounded-2xl border border-line bg-card px-5 py-6 md:px-10 md:py-10">
        <header className="flex flex-col gap-2 pb-6">
          <Bone className="h-8 w-72 max-w-full rounded-md md:h-8" />
          <Bone className="h-6 w-64 max-w-full rounded-md" />
          <Bone className="h-8 w-full rounded-md sm:h-4" />
          <Bone className="h-8 w-full rounded-md sm:h-4" />
          <Bone className="mt-3 h-10 w-36 rounded-full lg:h-8" />
        </header>
        {sections.map((section) => (
          <section key={section.title} className="grid gap-1.5 border-t border-line py-5 sm:grid-cols-[136px_1fr] sm:gap-6">
            <Bone className={`h-3.5 ${section.title} rounded-sm`} />
            <div className="flex min-w-0 flex-col gap-2">
              {section.summary ? <Bone className="cv-summary w-full rounded-md" /> : null}
              {Array.from({ length: section.lines }, (_, i) => (
                <Bone key={i} className="h-5 w-full rounded-md" />
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
