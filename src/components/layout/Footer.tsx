
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG, NAV_LINKS } from "@/config/site";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-[#EDE4DC]">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-logo text-2xl font-semibold text-primary">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="mt-4 max-w-sm font-nav text-sm leading-7 text-primary/65">
              {SITE_CONFIG.description} Har bir uslub uchun nafis va
              zamonaviy tanlov.
            </p>

            <a
              href="https://www.instagram.com/zuhra_romol/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram sahifamiz"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              <FaInstagram className="h-[18px] w-[18px]" />
            </a>
          </div>

          <div>
            <h3 className="font-nav text-sm font-semibold text-primary">
              Navigatsiya
            </h3>

            <nav className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit font-nav text-sm text-primary/65 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-nav text-sm font-semibold text-primary">
              Biz bilan bog'laning
            </h3>

            <div className="mt-5 flex flex-col gap-4">
              <a
                href="https://www.instagram.com/zuhra_romol/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-3 font-nav text-sm text-primary/65 transition-colors hover:text-primary"
              >
                <FaInstagram className="h-4 w-4 shrink-0" />
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="flex items-center gap-3 font-nav text-sm text-primary/65">
                <MapPin className="h-4 w-4 shrink-0" />
                O'zbekiston
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-primary/10 py-5 text-center sm:flex-row sm:text-left">
          <p className="font-nav text-xs leading-5 text-primary/55">
            © {currentYear} {SITE_CONFIG.fullName}. Barcha huquqlar himoyalangan.
          </p>

          <p className="font-nav text-xs text-primary/55">
            Nafislik har bir detalda.
          </p>
        </div>
      </Container>
    </footer>
  );
}
