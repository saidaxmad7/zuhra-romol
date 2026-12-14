
import {
  Truck,
  ShieldCheck,
  CreditCard,
  Headset,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

const features = [
  {
    id: 1,
    title: "Tez yetkazib berish",
    description: "Butun O'zbekiston bo'ylab yetkazib berish.",
    icon: Truck,
  },
  {
    id: 2,
    title: "Sifat kafolati",
    description: "Ishonchli va sifatli mahsulotlar.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Qulay to'lov",
    description: "Siz uchun qulay to'lov imkoniyatlari.",
    icon: CreditCard,
  },
  {
    id: 4,
    title: "Mijozlarga yordam",
    description: "Har doim aloqadamiz.",
    icon: Headset,
  },
];

export function Features() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="flex items-start gap-3 sm:gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/15 text-primary sm:h-12 sm:w-12">
                  <Icon
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    strokeWidth={1.5}
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="font-nav text-xs font-semibold text-primary sm:text-sm">
                    {feature.title}
                  </h3>

                  <p className="mt-1 font-nav text-[10px] leading-5 text-primary/60 sm:text-xs sm:leading-6">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
