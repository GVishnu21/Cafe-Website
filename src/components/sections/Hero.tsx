import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { site } from "@/lib/data";
import { withVersion } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden pt-24">
      <Image
        src={withVersion("/images/hero-bg.svg")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="from-navy via-navy/60 to-navy/30 absolute inset-0 bg-gradient-to-t" />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-cream-soft mb-4 text-sm font-semibold tracking-[0.2em] uppercase">
            Nagole, Hyderabad
          </p>
          <h1 className="font-display text-cream text-4xl leading-[1.05] text-balance sm:text-5xl md:text-6xl">
            {site.tagline}
          </h1>
          <p className="text-cream-soft mt-5 max-w-lg text-base leading-relaxed sm:text-lg">
            {site.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#reserve" size="lg">
              Reserve a Table
            </Button>
            <Button href="#order" variant="onDark" size="lg">
              Order Online
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
