'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Heart,
    ShoppingBag,
    Trash2,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Container } from '@/components/ui/Container';
import { useStore } from '@/context/StoreContext';
import { cn, formatPrice } from '@/lib/utils';

export default function SevimlilarPage() {
    const {
        wishlist,
        wishlistCount,
        removeFromWishlist,
        clearWishlist,
        addToCart,
        isInCart,
    } = useStore();

    return (
        <>
            <Header />

            <main className='flex-1 py-10 sm:py-14 lg:py-16'>
                <Container>
                    <div className='mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-6'>
                        <div>
                            <Link
                                href='/'
                                className='inline-flex items-center gap-2 font-nav text-xs font-medium text-primary/65 transition-colors hover:text-primary'
                            >
                                <ArrowLeft className='h-3.5 w-3.5' />
                                Bosh sahifaga qaytish
                            </Link>

                            <h1 className='mt-3 font-logo text-3xl font-medium text-primary sm:text-4xl'>
                                Yoqtirilganlar
                            </h1>

                            <p className='mt-1.5 font-nav text-sm text-primary/65'>
                                {wishlistCount > 0
                                    ? `${wishlistCount} ta sevimli mahsulotingiz`
                                    : "Yoqtirgan ro'mollaringiz shu yerda saqlanadi"}
                            </p>
                        </div>

                        {wishlist.length > 0 && (
                            <button
                                type='button'
                                onClick={clearWishlist}
                                className='inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 font-nav text-xs font-medium text-primary transition-colors hover:bg-secondary'
                            >
                                <Trash2 className='h-3.5 w-3.5' />
                                Barchasini tozalash
                            </button>
                        )}
                    </div>

                    {wishlist.length === 0 ? (
                        <div className='mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center sm:p-12'>
                            <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary'>
                                <Heart className='h-6 w-6' strokeWidth={1.65} />
                            </div>

                            <h2 className='mt-5 font-logo text-2xl font-medium text-primary'>
                                Yoqtirilgan mahsulotlar hozircha yo&apos;q
                            </h2>

                            <p className='mt-2.5 font-nav text-sm leading-6 text-primary/65'>
                                Yoqqan mahsulotlaringizdagi yurakcha belgisini
                                bosing — ularni keyinroq oson topish uchun shu
                                yerda saqlaymiz.
                            </p>

                            <Link
                                href='/#romollar'
                                className='mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 font-nav text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'
                            >
                                Kolleksiyani ko&apos;rish
                                <ArrowRight className='h-4 w-4' />
                            </Link>
                        </div>
                    ) : (
                        <div className='grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 lg:gap-6'>
                            {wishlist.map((product) => {
                                const isAdded = isInCart(product.id);

                                return (
                                    <article
                                        key={product.id}
                                        className='group flex min-w-0 flex-col'
                                    >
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
                                                        product.badge ===
                                                            'Aksiya'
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
                                                    removeFromWishlist(
                                                        product.id,
                                                    )
                                                }
                                                aria-label='Sevimlilardan olib tashlash'
                                                aria-pressed={true}
                                                className='absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm backdrop-blur-sm transition-all hover:scale-110 sm:right-3 sm:top-3 sm:h-9 sm:w-9'
                                            >
                                                <Heart
                                                    className='h-[17px] w-[17px] fill-[#A66F53] text-[#A66F53]'
                                                    strokeWidth={1.7}
                                                />
                                            </button>
                                        </div>

                                        <div className='mt-3 flex flex-1 flex-col'>
                                            <h2 className='truncate font-product-name text-xs font-medium text-primary sm:text-sm'>
                                                {product.name}
                                            </h2>

                                            <div className='mt-1 flex flex-wrap items-center gap-x-2 gap-y-1'>
                                                <span className='font-price text-sm font-semibold text-primary sm:text-base'>
                                                    {formatPrice(product.price)}
                                                </span>

                                                {product.oldPrice && (
                                                    <span className='font-price text-[10px] text-primary/45 line-through sm:text-xs'>
                                                        {formatPrice(
                                                            product.oldPrice,
                                                        )}
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                type='button'
                                                onClick={() =>
                                                    addToCart(product)
                                                }
                                                disabled={isAdded}
                                                className={cn(
                                                    'font-button mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full text-xs font-medium transition-colors sm:text-sm',
                                                    isAdded
                                                        ? 'bg-[#8A9A7B] text-white'
                                                        : 'bg-primary text-primary-foreground hover:bg-primary/90',
                                                )}
                                            >
                                                {isAdded ? (
                                                    <>
                                                        <Check className='h-4 w-4' />
                                                        Savatchada
                                                    </>
                                                ) : (
                                                    <>
                                                        <ShoppingBag className='h-4 w-4' />
                                                        Savatchaga qo&apos;shish
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </Container>
            </main>

            <Footer />
        </>
    );
}
