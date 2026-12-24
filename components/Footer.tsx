import Link from "next/link";
import { siteConfig } from "@/site.config";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TelegramIcon,
} from "./icons";
import ResponsiveImage from "./ResponsiveImage";

const socials = [
  {
    label: "Instagram",
    href: siteConfig.socials.instagram,
    Icon: InstagramIcon,
  },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedInIcon },
  { label: "Telegram", href: siteConfig.socials.telegram, Icon: TelegramIcon },
];

const heading = "mb-5 text-lg font-bold sm:text-2xl";
const contactRow = "flex items-center gap-2 text-foreground/75 sm:gap-4";
const contactIcon = "size-5 shrink-0 sm:size-7";

export default function Footer() {
  const { contact } = siteConfig;

  return (
    <footer id="contact" className="px-6 py-16 md:px-10 lg:py-24">
      {/* Below xl: about on top, links and contact in one row, emblem at the bottom. */}
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-12 xl:grid-cols-[1.4fr_1fr_1.2fr_auto] xl:gap-16">
        <div className="col-span-2 text-center xl:col-span-1 xl:text-start">
          <h2 className={heading}>درباره ما</h2>
          <div className="mx-auto max-w-xl space-y-4 text-base leading-8 text-foreground/75 xl:mx-0 xl:max-w-sm xl:text-justify">
            <p>
              ما تو بلک جک از پوسته پسته‌ی مرغوب استفاده می‌کنیم؛ پوسته‌ای که
              چگالی بالایی داره و همین باعث می‌شه زغال دیرتر بسوزه و حرارتش
              یکدست بمونه. مواد اولیه رو با دقت انتخاب می‌کنیم، چون می‌دونیم
              زغال بد رو با هیچ ترفندی نمی‌شه درست کرد. نتیجه‌ش هم اینه: خاکستر
              سفید، دود و بوی کمتر و یه تجربه‌ی تمیزتر.
            </p>
            <p>
              بسته‌بندی شیک فقط ظاهر ماجراست. کیفیت واقعی از همون ماده اولیه
              شروع می‌شه.
            </p>
          </div>
        </div>

        <nav
          aria-label="دسترسی سریع"
          className="justify-self-center text-sm sm:text-base xl:justify-self-start"
        >
          <h2 className={heading}>دسترسی سریع</h2>
          <ul className="space-y-4 text-foreground/75">
            {siteConfig.quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="justify-self-center text-sm sm:text-base xl:justify-self-start">
          <h2 className={heading}>راه های ارتباطی</h2>
          <address className="space-y-6 not-italic">
            <p className={contactRow}>
              <PinIcon className={contactIcon} />
              {contact.address}
            </p>
            <p className={contactRow}>
              <PhoneIcon className={contactIcon} />
              <a href={contact.phoneHref} dir="ltr" className="hover-link">
                {contact.phone}
              </a>
            </p>
            <p className={contactRow}>
              <MailIcon className={contactIcon} />
              <a
                href={`mailto:${contact.email}`}
                dir="ltr"
                className="hover-link"
              >
                {contact.email}
              </a>
            </p>
          </address>
        </div>

        <div className="col-span-2 flex flex-col items-center justify-between gap-8 xl:col-span-1">
          <ResponsiveImage
            image="jack"
            alt="نشان بلک جک"
            sizes="144px"
            className="h-auto w-36 rounded-full bg-white"
          />
          <ul className="flex gap-8 text-accent" dir="ltr">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="block transition-opacity duration-300 hover:opacity-60"
                  {...(href !== "#" && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  <Icon className="size-7" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
