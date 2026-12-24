import Parallax from "../Parallax";
import Reveal from "../Reveal";
import ResponsiveImage from "../ResponsiveImage";

export default function Packaging() {
  return (
    <section id="products" className="py-24 lg:py-0">
      {/*
        Desktop follows the 16:9 design frame. Columns, right to left:
        space 14.8% | boxes 42.2% | caption 33.5% | space 9.5%
      */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-12 lg:grid lg:min-h-[min(56.25vw,810px)] lg:grid-cols-[14.8fr_42.2fr_33.5fr_9.5fr] lg:content-center lg:gap-0">
        <div className="flex w-full flex-col items-center px-6 text-center sm:w-[480px] lg:col-start-3 lg:row-start-1 lg:w-auto lg:self-center lg:px-0">
          <ResponsiveImage
            image="jack"
            alt=""
            sizes="(min-width: 1440px) 144px, 160px"
            className="h-auto w-36 rounded-full bg-white lg:w-[min(10vw,144px)]"
          />
          <Reveal className="mt-8">
            <p className="text-lg leading-9 md:text-xl md:leading-10 lg:text-lg lg:leading-9 xl:text-[1.375rem] xl:leading-10">
              بسته‌بندی شیک فقط ظاهر ماجراست.
              <br />
              کیفیت واقعی از همون ماده اولیه شروع می‌شه.
            </p>
          </Reveal>
        </div>
        <Parallax className="w-full md:w-[600px] lg:col-start-2 lg:row-start-1 lg:w-auto lg:translate-y-[11%] lg:self-center">
          <ResponsiveImage
            image="packaging"
            alt="دو بسته زغال نارگیل بلک جک"
            sizes="(min-width: 1440px) 610px, (min-width: 1024px) 43vw, (min-width: 768px) 600px, 100vw"
            className="fade-edges h-auto w-full"
          />
        </Parallax>
      </div>
    </section>
  );
}
