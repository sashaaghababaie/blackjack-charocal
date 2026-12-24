import Reveal from "../Reveal";
import ResponsiveImage from "../ResponsiveImage";

const paragraphs = [
  "ما تو بلک جک از پوسته پسته‌ی مرغوب استفاده می‌کنیم؛ پوسته‌ای که چگالی بالایی داره و همین باعث می‌شه زغال دیرتر بسوزه و حرارتش یکدست بمونه.",
  "مواد اولیه رو با دقت انتخاب می‌کنیم، چون می‌دونیم زغال بد رو با هیچ ترفندی نمی‌شه درست کرد. نتیجه‌ش هم اینه: خاکستر سفید، دود و بوی کمتر و یه تجربه‌ی تمیزتر.",
  "بسته‌بندی شیک فقط ظاهر ماجراست. کیفیت واقعی از همون ماده اولیه شروع می‌شه.",
];

export default function About() {
  return (
    <section id="about" className="flex flex-col items-center pt-24 md:pt-32">
      <div className="w-full px-6 text-center sm:w-[600px] md:w-[720px] lg:w-[860px]">
        <Reveal>
          <h1 className="text-3xl leading-relaxed font-extrabold text-balance md:text-4xl lg:text-5xl lg:leading-relaxed">
            بلک جک؛ انتخاب کسایی که کیفیت براشون مهمه.
          </h1>
        </Reveal>
        <div className="mt-8 text-foreground/75 space-y-6 text-lg leading-9 md:text-xl md:leading-10 lg:mt-10 lg:text-2xl lg:leading-11">
          {paragraphs.map((text) => (
            <Reveal key={text}>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <ResponsiveImage
        image="about"
        alt="زغال‌های گداخته روی سر قلیان"
        sizes="(min-width: 1024px) 540px, (min-width: 768px) 460px, 100vw"
        className="fade-edges mt-12 h-auto w-full md:w-[460px] lg:w-[540px]"
      />
    </section>
  );
}
