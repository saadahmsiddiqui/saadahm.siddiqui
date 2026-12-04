import { useEffect } from "react";
import { useLocation } from "react-router";
import Container from "./container";
import Explore from "./explore";
import SignalField from "./signal-field";

export default function Home() {
  const { hash, key } = useLocation();

  // Scroll to a section when arriving with a hash, e.g. /#experience.
  useEffect(() => {
    if (!hash) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [hash, key]);

  return (
    <>
      <section className="relative">
        {/* Extends up behind the header so the field starts at the top of the page. */}
        <SignalField className="signal-mask snap-start absolute inset-x-0 -top-40 bottom-0 -z-10" />
        <Container className="settle flex min-h-[calc(100svh-4.5rem)] flex-col sm:min-h-[calc(100svh-6rem)] justify-center py-20">
          <h1 className="text-[2.25rem] leading-[1.1] font-light tracking-[-0.01em] text-paper sm:text-[3.25rem] lg:text-[4rem]">
            Hi, I’m Saad.
          </h1>
          <p className="mt-8 max-w-[34rem] text-md lg:max-w-[42rem] leading-relaxed">
            Welcome to my corner of the internet. This is where I keep the
            things I love: the movies and TV shows I keep coming back to, the
            music on repeat, and the video games I’ve sunk far too many hours
            into. You’ll also find photos from the cities I’ve lived in and the
            places I’ve wandered through, from Karachi to Berlin and beyond.
            And if you’re here for the work, there are the projects I’ve built
            and the roles I’ve had along the way, from 24/7 financial exchanges
            to climate disaster management.
          </p>
        </Container>
      </section>

      <Explore />
    </>
  );
}
