import ResponsiveImage from "../ResponsiveImage";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center pt-36 lg:landscape:min-h-svh lg:landscape:pt-24">
      <ResponsiveImage
        image="hero"
        alt="جعبه زغال نارگیل بلک جک در کنار قلیان"
        sizes="(min-width: 1440px) 1100px, (min-width: 768px) 80vw, 100vw"
        priority
        className="fade-edges h-auto w-full md:w-[min(80vw,1100px,115svh)]"
      />
    </section>
  );
}
