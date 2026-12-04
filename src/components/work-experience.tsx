import { LuDownload } from "react-icons/lu";
import cvUrl from "../assets/docs/curriculum-vitae.pdf";
import { entriesOfKind, formatYears } from "../content/entries";
import Container from "./container";
import Timeline from "./timeline";

export default function WorkExperience() {
  const work = entriesOfKind("work").map((entry) => ({
    id: entry.title,
    when: formatYears(entry),
    title: entry.title,
    detail: entry.detail,
    description: entry.description,
    meta: entry.place && `${entry.place}${entry.remote ? " (remote)" : ""}`,
    href: entry.href,
  }));

  return (
    <Container>
      <section
        id="experience"
        className="mt-24 scroll-mt-10"
        aria-labelledby="work-heading"
      >
        <div className="mb-8 flex items-center justify-between gap-4 text-sm">
          <h2 id="work-heading" className="text-dust">
            Where I’ve worked
          </h2>
          <a
            href={cvUrl}
            download="saad-ahmed-siddiqui-cv.pdf"
            className="inline-flex items-center gap-2 text-dust transition-colors hover:text-lamp"
          >
            <LuDownload aria-hidden="true" className="size-4" />
            Download CV
          </a>
        </div>
        <Timeline items={work} />
      </section>
    </Container>
  );
}
