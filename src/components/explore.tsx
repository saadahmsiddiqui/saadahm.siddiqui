import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { LuArrowRight } from "react-icons/lu";
import { explore } from "../content/explore";
import Container from "./container";
import ExplorePreview from "./explore-preview";

type Item = (typeof explore)[number];

const pad = (n: number) => String(n).padStart(2, "0");

/** One page to visit, filling the screen. Its preview opens once it scrolls into view. */
function ExploreItem({ item, index }: { item: Item; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const { icon: Icon } = item;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby={`explore-${index}`}
      className="flex min-h-svh snap-start items-center border-t border-deep py-16"
    >
      <Container className="w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div
            className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <p className="flex items-center gap-3 text-sm text-dust tabular-nums">
              <Icon aria-hidden="true" className="size-5" />
              {pad(index + 1)} / {pad(explore.length)}
            </p>
            <h3
              id={`explore-${index}`}
              className="mt-6 text-[2.25rem] leading-[1.1] font-light text-paper sm:text-[3rem]"
            >
              {item.title}
            </h3>
            <p className="mt-4 max-w-[28rem] text-lg leading-relaxed text-dust">{item.body}</p>
            <Link
              to={item.to}
              className="group mt-8 inline-flex items-center gap-2 text-paper transition-colors hover:text-lamp"
            >
              Open {item.title.toLowerCase()}
              <LuArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <Link
            to={item.to}
            tabIndex={-1}
            aria-hidden="true"
            style={{ "--open": inView ? 1 : 0 } as CSSProperties}
            className={`flex h-[40svh] items-center rounded-md border border-deep bg-[var(--slate-2)] p-6 transition-opacity duration-700 motion-reduce:transition-none sm:p-10 lg:h-[60svh] ${
              inView ? "opacity-100" : "opacity-0"
            }`}
          >
            <ExplorePreview to={item.to} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/** Pages to visit, one screen each; scrolling snaps from one to the next. */
export default function Explore() {
  // Snap the page to each screen only while the home page is shown.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap-y", "snap-mandatory");
    return () => root.classList.remove("snap-y", "snap-mandatory");
  }, []);

  return (
    <section aria-labelledby="explore-heading">
      <h2 id="explore-heading" className="sr-only">
        Explore
      </h2>
      {explore.map((item, index) => (
        <ExploreItem key={item.to} item={item} index={index} />
      ))}
    </section>
  );
}
