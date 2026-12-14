import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import heroBg from '@/assets/images/hero-bg.png';

export function Hero() {
    return (
        <section className='relative isolate overflow-hidden'>
            <Image
                src={heroBg}
                alt="Zuhra Ro'mol yangi kolleksiyasi"
                fill
                priority
                sizes='100vw'
                className='object-cover object-[62%_center] sm:object-center'
            />

            <div className='absolute inset-0 -z-0 bg-gradient-to-r from-[#F3EAE2]/95 via-[#F3EAE2]/75 to-[#F3EAE2]/10' />

            <Container className='relative z-10 flex min-h-[500px] items-center py-16 sm:min-h-[540px] lg:min-h-[580px]'>
                <div className='max-w-[530px]'>
                    <span className='inline-flex items-center rounded-full border border-primary/20 bg-white/20 px-4 py-1.5 font-nav text-xs font-medium tracking-wide text-primary backdrop-blur-sm sm:text-sm'>
                        Yangi kolleksiya
                    </span>

                    <h1 className='mt-6 font-logo text-[42px] font-medium leading-[1.12] tracking-tight text-primary sm:text-5xl lg:text-[64px]'>
                        Nafislik har bir
                        <br />
                        detalda
                    </h1>

                    <p className='mt-5 max-w-[410px] font-nav text-sm leading-7 text-primary/80 sm:text-base sm:leading-8'>
                        Tabiiy ipak, kashmir va nafis ranglardagi ro'mollar
                        bilan o'z uslubingizni yarating.
                    </p>

                    <Link
                        href='/#romollar'
                        className='group mt-8 inline-flex h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 font-nav text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg'
                    >
                        Kolleksiyani ko'rish
                        <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
                    </Link>
                </div>
            </Container>
        </section>
    );
}
