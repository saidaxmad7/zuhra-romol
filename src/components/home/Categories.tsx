import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import romollarImage from '@/assets/images/romollar-category.png';
import romolBokslarImage from '@/assets/images/romol-bokslar-category.png';

const categories = [
    {
        id: 1,
        title: 'Romollar',
        description: 'Har bir uslub uchun nafis va zamonaviy romollar.',
        image: romollarImage,
        href: '/romollar',
        label: "Kolleksiyani ko'rish",
    },
    {
        id: 2,
        title: 'Romol bokslar',
        description: "Yaqinlaringiz uchun nafis va esda qolarli sovg'alar.",
        image: romolBokslarImage,
        href: '/romol-bokslar',
        label: "Bokslarni ko'rish",
    },
];

export function Categories() {
    return (
        <section className='py-12 sm:py-16 lg:py-20'>
            <Container>
                <div className='mb-7 sm:mb-9'>
                    <span className='font-nav text-xs font-medium uppercase tracking-[0.18em] text-primary/55'>
                        Bizning kolleksiyamiz
                    </span>

                    <h2 className='mt-2 font-logo text-3xl font-medium text-primary sm:text-4xl'>
                        Kategoriyalar
                    </h2>
                </div>

                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6'>
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={category.href}
                            className='group relative isolate flex min-h-[220px] items-center overflow-hidden rounded-2xl bg-[#E9DED4] sm:min-h-[260px] lg:min-h-[290px]'
                        >
                            <Image
                                src={category.image}
                                alt={category.title}
                                fill
                                sizes='(max-width: 640px) 100vw, 50vw'
                                className='object-cover transition-transform duration-700 group-hover:scale-105'
                            />

                            <div className='absolute inset-0 bg-gradient-to-r from-[#E9DED4]/95 via-[#E9DED4]/70 to-transparent' />

                            <div className='relative z-10 max-w-[75%] px-5 py-8 sm:max-w-[65%] sm:px-7 lg:px-9'>
                                <h3 className='font-logo text-2xl font-medium text-primary sm:text-3xl lg:text-4xl'>
                                    {category.title}
                                </h3>

                                <p className='mt-3 max-w-[250px] font-nav text-xs leading-6 text-primary/75 sm:text-sm sm:leading-7'>
                                    {category.description}
                                </p>

                                <span className='mt-5 inline-flex items-center gap-2 font-nav text-xs font-semibold text-primary sm:text-sm'>
                                    {category.label}

                                    <span className='flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white'>
                                        <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                                    </span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}
