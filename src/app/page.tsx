import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Menu } from "@/components/sections/Menu";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationHours } from "@/components/sections/LocationHours";
import { Reservation } from "@/components/sections/Reservation";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Testimonials />
      <LocationHours />
      <Reservation />
      <Newsletter />
    </>
  );
}
