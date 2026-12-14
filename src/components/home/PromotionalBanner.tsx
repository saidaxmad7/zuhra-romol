
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import promoBanner from "@/assets/images/promo-banner.png";

export function PromotionalBanner() {
  return (
    <section className="py-6 sm:py-8 lg:py-10" id='romol-bokslar'>
      <Container>
        <div className="group relative isolate flex min-h-[280px] items-center overflow-hidden rounded-2xl bg-[#E9DED4] sm:min-h-[320px] lg:min-h-[360px]">
          <Image
            src={promoBanner}
            alt="Zuhra Ro'mol maxsus sovg'a bokslar"
            fill
            sizes="(max-width: 640px) 100vw, 1200px"
            className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            priority={false}
          />

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#E9DED4]/95 via-[#E9DED4]/75 to-[#E9DED4]/10" />

          <div className="relative z-10 max-w-[85%] px-5 py-10 sm:max-w-[65%] sm:px-8 lg:max-w-[55%] lg:px-12">
            <span className="font-nav text-[10px] font-medium uppercase tracking-[0.18em] text-primary/55 sm:text-xs">
              Maxsus sovg'alar
            </span>

            <h2 className="mt-3 font-logo text-3xl font-medium leading-tight text-primary sm:text-4xl lg:text-5xl">
              Yaqinlaringizga nafis sovg'a
            </h2>

            <p className="mt-4 max-w-[380px] font-nav text-xs leading-6 text-primary/75 sm:text-sm sm:leading-7">
              Maxsus tayyorlangan romol bokslar bilan
              yaqinlaringizni xursand qiling.
            </p>

            <Link
              href="/romol-bokslar"
              className="mt-6 inline-flex h-11 items-center gap-3 rounded-full bg-primary px-6 font-nav text-xs font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/85 sm:h-12 sm:px-7 sm:text-sm"
            >
              Bokslarni ko'rish
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
