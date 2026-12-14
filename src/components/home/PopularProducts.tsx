'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

import medinaImage from '@/assets/images/medina-romol-demo.png';
import satinImage from '@/assets/images/satin-romol-demo.png';
import chiffonImage from '@/assets/images/chiffon-romol-demo.png';
import boxImage from '@/assets/images/romol-boks-classic-demo.png';

interface Product {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    image: typeof medinaImage;
    badge?: 'Yangi' | 'Aksiya';
}

const products: Product[] = [
    {
        id: 1,
        name: 'Medina romol',
        price: 89000,
        image: medinaImage,
    },
    {
        id: 2,
        name: 'Satin romol',
        price: 99000,
        image: satinImage,
        badge: 'Yangi',
    },
    {
        id: 3,
        name: 'Chiffon romol',
        price: 79000,
        image: chiffonImage,
    },
    {
        id: 4,
        name: 'Romol boks — Classic',
        price: 299000,
        oldPrice: 349000,
        image: boxImage,
        badge: 'Aksiya',
    },
];

export function PopularProducts() {
    const { toggleWishlist, addToCart, isInWishlist, isInCart } = useStore();

    return (
        <section id='romollar' className='py-12 sm:py-16 lg:py-20'>
            <Container>
                <div className='mb-7 flex items-end justify-between gap-4 sm:mb-9'>
                    <div>
                        <span className='font-nav text-[10px] font-medium uppercase tracking-[0.18em] text-primary/55 sm:text-xs'>
                            Siz uchun tanlangan
                        </span>

                        <h2 className='mt-2 font-logo text-2xl font-medium text-primary sm:text-3xl lg:text-4xl'>
                            Eng ommabop mahsulotlar
                        </h2>
                    </div>

                    <Link
                        href='/romollar'
                        className='hidden shrink-0 items-center gap-2 font-nav text-sm font-medium text-primary transition-colors hover:text-primary/60 sm:inline-flex'
                    >
                        Barchasini ko'rish
                        <ArrowRight className='h-4 w-4' />
                    </Link>
                </div>

                <div className='grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 lg:gap-6'>
                    {products.map((product) => {
                        const isFavorite = isInWishlist(product.id);
                        const isAdded = isInCart(product.id);

                        return (
                            <article key={product.id} className='group min-w-0'>
                                <div className='relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EAE1D9] sm:rounded-2xl'>
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes='(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw'
                                        className='object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                                    />

                                    {product.badge && (
                                        <span
                                            className={cn(
                                                'absolute left-2 top-2 rounded-full px-2.5 py-1 font-nav text-[10px] font-medium text-white sm:left-3 sm:top-3 sm:px-3 sm:text-xs',
                                                product.badge === 'Aksiya'
                                                    ? 'bg-[#A66F53]'
                                                    : 'bg-[#8D5964]',
                                            )}
                                        >
                                            {product.badge}
                                        </span>
                                    )}

                                    <button
                                        type='button'
                                        onClick={() =>
                                            toggleWishlist(product)
                                        }
                                        aria-label={
                                            isFavorite
                                                ? 'Sevimlilardan olib tashlash'
                                                : "Sevimlilarga qo'shish"
                                        }
                                        aria-pressed={isFavorite}
                                        className='absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm backdrop-blur-sm transition-all hover:scale-110 sm:right-3 sm:top-3 sm:h-9 sm:w-9'
                                    >
                                        <Heart
                                            className={cn(
                                                'h-[17px] w-[17px] transition-all',
                                                isFavorite &&
                                                    'fill-[#A66F53] text-[#A66F53]',
                                            )}
                                            strokeWidth={1.7}
                                        />
                                    </button>

                                    <button
                                        type='button'
                                        onClick={() => addToCart(product)}
                                        disabled={isAdded}
                                        aria-label={
                                            isAdded
                                                ? "Savatchaga qo'shildi"
                                                : "Savatchaga qo'shish"
                                        }
                                        className={cn(
                                            'absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-all duration-200 sm:bottom-3 sm:right-3 sm:h-10 sm:w-10',
                                            isAdded
                                                ? 'bg-[#8A9A7B] text-white'
                                                : 'bg-white/95 text-primary hover:bg-primary hover:text-white',
                                        )}
                                    >
                                        <ShoppingBag
                                            className='h-[17px] w-[17px]'
                                            strokeWidth={1.7}
                                        />
                                    </button>
                                </div>

                                <div className='mt-3'>
                                    <h3 className='truncate font-nav text-xs font-medium text-primary sm:text-sm'>
                                        {product.name}
                                    </h3>

                                    <div className='mt-1 flex flex-wrap items-center gap-x-2 gap-y-1'>
                                        <span className='font-price text-sm font-semibold text-primary sm:text-base'>
                                            {product.price.toLocaleString(
                                                'uz-UZ',
                                            )}{' '}
                                            so'm
                                        </span>

                                        {product.oldPrice && (
                                            <span className='font-price text-[10px] text-primary/45 line-through sm:text-xs'>
                                                {product.oldPrice.toLocaleString(
                                                    'uz-UZ',
                                                )}{' '}
                                                so'm
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <Link
                    href='/romollar'
                    className='mt-7 flex h-11 items-center justify-center gap-2 rounded-full border border-primary/20 font-nav text-sm font-medium text-primary transition-colors hover:bg-secondary sm:hidden'
                >
                    Barchasini ko'rish
                    <ArrowRight className='h-4 w-4' />
                </Link>
            </Container>
        </section>
    );
}
