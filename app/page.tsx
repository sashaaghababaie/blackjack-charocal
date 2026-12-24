import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import Packaging from "@/components/sections/Packaging";

// Reorder or insert sections here.
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Packaging />
    </main>
  );
}
