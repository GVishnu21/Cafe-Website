import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { withVersion } from "@/lib/utils";

const photos = [
  { src: withVersion("/images/hero-bg.jpg"), alt: "Cafe Folha interior — table setting" },
  { src: withVersion("/images/about-2.png"), alt: "Cafe Folha interior — booth seating" },
  { src: withVersion("/images/about-3.png"), alt: "Cafe Folha interior — lounge seating area" },
  { src: withVersion("/images/about-4.jpg"), alt: "Cafe Folha — decorated celebration corner" },
];

export function About() {
  return (
    <Section id="about" ariaLabel="About Cafe Folha">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Great food, whichever cuisine you're craving."
            align="left"
          />
          <FadeIn delay={0.1} className="text-fg-muted mt-6 space-y-4 leading-relaxed">
            <p>
              Cafe Folha started in Nagole on a simple idea: why choose between a comforting plate
              of biryani and a plate of creamy pasta when you don&rsquo;t have to? Today we run a
              full
              kitchen spanning Continental and Indian cuisine, but the instinct hasn&rsquo;t changed
              — cook honestly, season generously, and never rush a biryani.
            </p>
            <p>
              Whether you&rsquo;re in the mood for a grilled steak, a classic butter chicken, or
              just good coffee and dessert to close out the meal, everything here is made fresh, to
              order, every single day.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="border-gold mt-8 border-l-2 pl-5">
            <p className="font-display text-fg text-lg italic">
              &ldquo;We built the kind of place where everyone at the table finds something they
              love.&rdquo;
            </p>
            <p className="text-fg-muted mt-2 text-sm">— Founder, Cafe Folha</p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {photos.map((photo, i) => (
            <FadeIn key={photo.src} delay={i * 0.08} className={i % 2 === 1 ? "mt-8" : ""}>
              <div className="rounded-card relative aspect-[4/5] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
