"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import can from "@/public/assests/Mari-Baba.png";

const moments = [
  {
    id: "refresh",
    title: "REFRESH",
    subtitle: "Your Moment",
    copy: "A cold can in your hand. The first sip, the long exhale — the small pause that resets the rest of the day.",
  },
  {
    id: "energize",
    title: "ENERGIZE",
    subtitle: "Your Day",
    copy: "Bright, crisp and made to keep pace. When the day asks for more, Mari Baba answers without weighing you down.",
  },
  {
    id: "revitalize",
    title: "REVITALIZE",
    subtitle: "Your Spirit",
    copy: "Some drinks fill a glass. This one fills a moment. Familiar, easy and a little unexpected — a taste worth coming back to.",
  },
  {
    id: "experience",
    title: "EXPERIENCE",
    subtitle: "Pure Taste",
    copy: "No noise, no fuss. Just a can, cold from the fridge, and a flavour that stays with you after the last sip.",
  },
] as const;

const canXSteps = ["0px", "20vw", "13vw", "8vw", "15vw", "14vw", "20vw"];
const canYSteps = ["0px", "6vh", "9vh", "5vh", "0vh", "-15vh", "2vh"];
const canScaleSteps = [1.5, 1.14, 1, 1.1, 1.3, 1.08, 1];
const canRotateSteps = [0, 5, 0, -4, -5, 3, -8];
const total = 7;

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduce;
}

function Halftone({ side = "left" }: { side?: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 ${side === "left" ? "left-0" : "right-0"} w-1/2 bg-[radial-gradient(currentColor_2px,transparent_2.5px)] [background-size:16px_16px] opacity-[0.14]`}
    >
      <span className="absolute left-4 top-[140px] text-xs">+</span>
      <span className="absolute right-4 top-[140px] text-xs">+</span>
      <span className="absolute bottom-[140px] left-4 text-xs">+</span>
      <span className="absolute bottom-[140px] right-4 text-xs">+</span>
    </div>
  );
}

function SlideNumber({ n, dark = false }: { n: number; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-bold tabular-nums ${dark ? "text-paper/75" : "text-ink-2"}`}
    >
      <span className="inline-block size-2 bg-accent" aria-hidden="true" />
      {String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}
    </p>
  );
}

export default function CanLandingPage() {
  const [currentSection, setCurrentSection] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const canRef = useRef<HTMLDivElement | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLParagraphElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scroller = containerRef.current;
    if (!scroller) return;

    gsap.registerPlugin(ScrollTrigger);

    const firstSection = scroller.querySelector("section") ?? scroller;
    const scrollRange = () => scroller.scrollHeight - scroller.clientHeight;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: firstSection,
            scroller,
            start: "top top",
            end: () => `+=${scrollRange()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      if (reduceMotion) return;

      const can = canRef.current;
      if (can) {
        gsap.set(can, {
          x: canXSteps[0],
          y: canYSteps[0],
          scale: canScaleSteps[0],
          rotation: canRotateSteps[0],
        });
        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: firstSection,
            scroller,
            start: "top top",
            end: () => `+=${scrollRange()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        for (let i = 1; i < canXSteps.length; i += 1) {
          timeline.to(can, {
            x: canXSteps[i],
            y: canYSteps[i],
            scale: canScaleSteps[i],
            rotation: canRotateSteps[i],
          });
        }
      }

      if (floatRef.current) {
        gsap.to(floatRef.current, {
          y: -8,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      rootRef.current?.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40 },
          {
            y: 0,
            duration: 0.7,
            delay: Number(el.dataset.fade ?? 0),
            ease: "power3.out",
            scrollTrigger: { trigger: el, scroller, start: "top 88%", once: true },
          }
        );
      });

      if (cueRef.current) {
        gsap.to(cueRef.current, {
          y: 8,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      rootRef.current?.querySelectorAll<HTMLElement>("[data-spark]").forEach((el, i) => {
        gsap.to(el, {
          scale: 1.3,
          opacity: 1,
          duration: 1.2 + i * 0.3,
          delay: i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  useEffect(() => {
    const sections = sectionRefs.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = sections.indexOf(entry.target as HTMLElement);
          if (index !== -1) setCurrentSection(index);
        });
      },
      { root: containerRef.current, threshold: 0.5 }
    );
    sections.forEach((section) => section && observer.observe(section));
    return () => sections.forEach((section) => section && observer.unobserve(section));
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const ring = navRef.current?.querySelector<HTMLElement>("[data-active-ring]");
    if (!ring) return;
    const tween = gsap.fromTo(
      ring,
      { scale: 1.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" }
    );
    return () => {
      tween.kill();
      gsap.set(ring, { clearProps: "all" });
    };
  }, [currentSection, reduceMotion]);

  const scrollToSection = useCallback((index: number) => {
    setCurrentSection(index);
    sectionRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const register = (index: number) => (el: HTMLElement | null) => {
    sectionRefs.current[index] = el;
  };

  return (
    <div className="relative" ref={rootRef}>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-accent"
      />

      <div
        ref={containerRef}
        className="relative h-dvh snap-y snap-mandatory overflow-x-hidden overflow-y-scroll"
      >
        {/* 01 — REFRESH */}
        <section
          ref={register(0)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center border-b-[3px] border-ink bg-paper text-ink"
        >
          <Halftone side="right" />
          <div className="container relative z-[70] grid w-full grid-cols-1 items-center gap-10 py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div data-fade={0.1}>
                <SlideNumber n={1} />
              </div>
              <h1
                data-fade={0.2}
                className="mt-6 font-display text-[clamp(3.75rem,10vw,9rem)] leading-[0.95] tracking-[-0.02em]"
              >
                REFRESH
              </h1>
              <p data-fade={0.35} className="lead mt-6 text-ink-2">
                Your Moment
              </p>
              <p
                data-fade={0.5}
                className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-2"
              >
                {moments[0].copy}
              </p>
              <div data-fade={1} className="mt-10">
                <p
                  ref={cueRef}
                  className="flex items-center gap-2 text-base font-bold text-ink"
                >
                  Scroll down <ArrowDown className="size-4" aria-hidden="true" />
                </p>
              </div>
            </div>
            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
          </div>
        </section>

        {/* 02 — ENERGIZE */}
        <section
          ref={register(1)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center border-b-[3px] border-ink bg-accent text-accent-ink"
        >
          <Halftone side="left" />
          <div className="container relative z-10 grid w-full grid-cols-1 items-center gap-10 py-20 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div data-fade={0.1}>
                <SlideNumber n={2} dark />
              </div>
              <h2
                data-fade={0.2}
                className="mt-6 font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.95] tracking-[-0.02em]"
              >
                ENERGIZE
              </h2>
              <p data-fade={0.35} className="lead mt-6">
                Your Day
              </p>
              <p data-fade={0.5} className="mt-6 max-w-[46ch] text-lg leading-relaxed">
                {moments[1].copy}
              </p>
            </div>
            <div className="hidden lg:col-span-3 lg:block" aria-hidden="true" />
          </div>
        </section>

        {/* 03 — REVITALIZE */}
        <section
          ref={register(2)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center border-b-[3px] border-ink bg-paper-2 text-ink"
        >
          <Halftone side="right" />
          <div className="container relative z-10 grid w-full grid-cols-1 items-center gap-10 py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div data-fade={0.1}>
                <SlideNumber n={3} />
              </div>
              <h2
                data-fade={0.2}
                className="mt-6 font-display text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.95] tracking-[-0.02em]"
              >
                REVITALIZE
              </h2>
              <p data-fade={0.35} className="lead mt-6 text-ink-2">
                Your Spirit
              </p>
              <p
                data-fade={0.5}
                className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-2"
              >
                {moments[2].copy}
              </p>
            </div>
            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
          </div>
        </section>

        {/* 04 — EXPERIENCE */}
        <section
          ref={register(3)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center border-b-[3px] border-ink bg-ink text-paper"
        >
          <Halftone side="left" />
          <div className="container relative z-10 grid w-full grid-cols-1 items-center gap-10 py-20 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div data-fade={0.1}>
                <SlideNumber n={4} dark />
              </div>
              <h2
                data-fade={0.2}
                className="mt-6 font-display text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.95] tracking-[-0.02em]"
              >
                EXPERIENCE
              </h2>
              <p data-fade={0.35} className="lead mt-6 text-paper/85">
                Pure Taste
              </p>
              <p
                data-fade={0.5}
                className="mt-6 max-w-[46ch] text-lg leading-relaxed text-paper/80"
              >
                {moments[3].copy}
              </p>
              <div data-fade={0.65} className="mt-10">
                <Button
                  type="button"
                  onClick={() => undefined}
                  className="border-paper bg-paper px-8 text-ink hover:bg-accent hover:text-accent-ink focus-visible:outline-paper!"
                >
                  Get Yours Now
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div className="hidden lg:col-span-3 lg:block" aria-hidden="true" />
          </div>
        </section>

        {/* 05 — THE CAN */}
        <section
          ref={register(4)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center border-b-[3px] border-ink bg-paper text-ink"
        >
          <Halftone side="right" />
          <div className="container relative z-10 grid w-full grid-cols-1 items-center gap-12 py-20 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div data-fade={0.1}>
                <SlideNumber n={5} />
              </div>
              <h2
                data-fade={0.2}
                className="mt-6 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em]"
              >
                THE CAN
              </h2>
              <p data-fade={0.35} className="lead mt-6 text-ink-2">
                Made to be held
              </p>
              <p
                data-fade={0.5}
                className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-2"
              >
                Considered from the first glance to the last drop. A can that looks
                like what it tastes like: clear, confident, unmistakably Mari Baba.
              </p>
            </div>
            <div data-fade={0.3} className="lg:col-span-6">
              <Card
                data-kind="product"
                className="mx-auto grid w-full max-w-[520px] grid-cols-1 items-center gap-8 border-[3px] border-ink bg-paper-2 px-8 py-10 sm:grid-cols-2"
              >
                <div className="mx-auto w-full max-w-[240px]">
                  <Image src={can} alt="Mari Baba can" width={500} height={500} className="h-auto w-full" />
                </div>
                <ul className="space-y-5">
                  {["Cold", "Crisp", "Clean"].map((word, i) => (
                    <li key={word} className="flex items-center gap-3 border-b border-rule pb-3 last:border-0">
                      <span className="text-sm font-bold tabular-nums text-accent-deep">0{i + 1}</span>
                      <span className="font-display text-title text-ink">{word}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* 06 — FOUR MOMENTS */}
        <section
          ref={register(5)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center border-b-[3px] border-ink bg-paper-3 text-ink"
        >
          <div className="container relative z-10 w-full py-20">
            <div data-fade={0.1}>
              <SlideNumber n={6} />
            </div>
            <h2
              data-fade={0.2}
              className="mt-6 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em]"
            >
              FOUR MOMENTS
            </h2>
            <p data-fade={0.35} className="lead mt-6 text-ink-2">
              One can, every mood
            </p>
            <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2">
              {moments.map((moment, index) => (
                <li key={moment.id} data-fade={0.4 + index * 0.08}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(index)}
                    className="group flex w-full items-baseline justify-between gap-4 border-t-[3px] border-ink py-1.5 text-left focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-4"
                  >
                    <span className="font-display text-title text-ink transition-colors group-hover:text-accent-deep">
                      {moment.title}
                    </span>
                    <span className="text-sm text-ink-2">{moment.subtitle}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 07 — GET YOURS NOW */}
        <section
          ref={register(6)}
          className="relative flex h-dvh w-full snap-start snap-always flex-col justify-center bg-accent text-accent-ink"
        >
          <Halftone side="left" />
          <div className="container relative z-10 grid w-full grid-cols-1 items-center gap-10 py-20 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div data-fade={0.1}>
                <SlideNumber n={7} dark />
              </div>
              <h2
                data-fade={0.2}
                className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em]"
              >
                GET YOURS NOW
              </h2>
              <p data-fade={0.35} className="lead mt-6">
                Your moment starts here
              </p>
              <p
                data-fade={0.5}
                className="mt-6 max-w-[46ch] text-lg leading-relaxed"
              >
                Find your moment. Take it cold. Keep the can close.
              </p>
              <div data-fade={0.65} className="mt-10 flex flex-wrap items-center gap-6">
                <Button
                  type="button"
                  onClick={() => undefined}
                  className="border-ink bg-ink px-8 text-paper hover:bg-paper hover:text-ink focus-visible:outline-ink!"
                >
                  Get Yours Now
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
                <button
                  type="button"
                  onClick={() => scrollToSection(0)}
                  className="inline-flex min-h-12 items-center border-b-[3px] border-accent-ink pb-1 text-base font-bold focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4"
                >
                  Back to the top
                </button>
              </div>
            </div>
            <div className="hidden lg:col-span-3 lg:block" aria-hidden="true" />
          </div>
        </section>
      </div>

      {/* Floating can — scroll-driven x/y, scale and small tilts, plus a gentle idle float */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="translate-y-[24vh] md:translate-y-0">
          <div ref={canRef} className="relative">
            <div ref={floatRef} className="relative">
              <Image
                src={can}
                alt=""
                width={400}
                height={400}
                priority
                className="h-auto w-[clamp(150px,26vw,400px)]"
              />
              {[
                "-top-2 -right-2 size-3",
                "top-1/2 -left-3 size-2.5",
                "bottom-8 right-1 size-2.5",
              ].map((pos) => (
                <span
                  key={pos}
                  data-spark
                  className={`absolute rounded-full bg-accent ring-2 ring-ink/20 ${pos}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <nav
        ref={navRef}
        aria-label="Jump to a moment"
        className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 gap-4 md:left-8 md:top-1/2 md:bottom-auto md:flex-col md:gap-5 md:-translate-x-0 md:-translate-y-1/2"
      >
        {Array.from({ length: total }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => scrollToSection(index)}
            aria-label={`Go to section ${index + 1}`}
            aria-current={currentSection === index ? "true" : undefined}
            className="group relative grid size-6 place-items-center focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
          >
            {currentSection === index && (
              <span
                data-active-ring
                className="absolute inset-0 rounded-full border-2 border-paper"
              />
            )}
            <span
              className={`size-2.5 rounded-full transition-colors duration-[var(--dur-short)] ${
                currentSection === index
                  ? "bg-accent"
                  : "bg-paper/60 group-hover:bg-paper"
              }`}
            />
            <span className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 whitespace-nowrap border-2 border-ink bg-paper px-2 py-1 text-xs font-bold text-ink opacity-0 transition-opacity duration-[var(--dur-short)] group-hover:opacity-100 md:block">
              {index < 4 ? moments[index].title : ["The Can", "Four Moments", "Get Yours"][index - 4]}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

