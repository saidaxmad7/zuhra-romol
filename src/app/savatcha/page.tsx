'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Container } from '@/components/ui/Container';
import { useStore } from '@/context/StoreContext';
import { cn, formatPrice } from '@/lib/utils';

export default function SavatchaPage() {
    const {
        cart,
        cartCount,
        updateQuantity,
        removeFromCart,
        clearCart,
        showToast,
    } = useStore();

    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [customerAddress, setCustomerAddress] = useState('');
    const [orderSubmitted, setOrderSubmitted] = useState(false);

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    const totalSavings = cart.reduce((sum, item) => {
        if (!item.oldPrice || item.oldPrice <= item.price) return sum;
        return sum + (item.oldPrice - item.price) * item.quantity;
    }, 0);

    const handleOrderSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!customerName.trim() || !customerPhone.trim() || cart.length === 0) {
            return;
        }
        clearCart();
        setOrderSubmitted(true);
        showToast(
            'Buyurtmangiz qabul qilindi!',
            'Tez orada operatorimiz siz bilan bog‘lanadi',
        );
    };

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
                                Savatcha
                            </h1>

                            <p className='mt-1.5 font-nav text-sm text-primary/65'>
                                {cartCount > 0
                                    ? `Savatchangizda ${cartCount} ta mahsulot bor`
                                    : "Tanlangan mahsulotlaringiz shu yerda ko'rinadi"}
                            </p>
                        </div>

                        {cart.length > 0 && (
                            <button
                                type='button'
                                onClick={clearCart}
                                className='inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 font-nav text-xs font-medium text-primary transition-colors hover:bg-secondary'
                            >
                                <Trash2 className='h-3.5 w-3.5' />
                                Savatchani tozalash
                            </button>
                        )}
                    </div>

                    {orderSubmitted ? (
                        <div className='mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center sm:p-12'>
                            <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary'>
                                <CheckCircle2
                                    className='h-7 w-7'
                                    strokeWidth={1.7}
                                />
                            </div>

                            <h2 className='mt-5 font-logo text-2xl font-medium text-primary sm:text-3xl'>
                                Buyurtmangiz qabul qilindi
                            </h2>

                            <p className='mt-3 font-nav text-sm leading-6 text-primary/70'>
                                Rahmat,{' '}
                                <span className='font-medium text-primary'>
                                    {customerName}
                                </span>
                                ! Tez orada{' '}
                                <span className='font-price font-medium text-primary'>
                                    {customerPhone}
                                </span>{' '}
                                raqamingizga bog&apos;lanib buyurtmangizni
                                tasdiqlaymiz.
                            </p>

                            <div className='mt-7 flex flex-wrap items-center justify-center gap-3'>
                                <Link
                                    href='/#romollar'
                                    onClick={() => setOrderSubmitted(false)}
                                    className='inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 font-nav text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'
                                >
                                    Xaridni davom ettirish
                                    <ArrowRight className='h-4 w-4' />
                                </Link>

                                <a
                                    href='https://www.instagram.com/zuhra_romol/'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='inline-flex h-11 items-center rounded-full border border-primary/20 px-6 font-nav text-sm font-medium text-primary transition-colors hover:bg-secondary'
                                >
                                    Instagram sahifamiz
                                </a>
                            </div>
                        </div>
                    ) : cart.length === 0 ? (
                        <div className='mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center sm:p-12'>
                            <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary'>
                                <ShoppingBag
                                    className='h-6 w-6'
                                    strokeWidth={1.65}
                                />
                            </div>

                            <h2 className='mt-5 font-logo text-2xl font-medium text-primary'>
                                Savatchangiz hozircha bo&apos;sh
                            </h2>

                            <p className='mt-2.5 font-nav text-sm leading-6 text-primary/65'>
                                Nafis ro&apos;mollar va sovg&apos;a bokslar
                                kolleksiyamizdan o&apos;zingizga yoqqanini
                                tanlang.
                            </p>

                            <div className='mt-7 flex flex-wrap items-center justify-center gap-3'>
                                <Link
                                    href='/#romollar'
                                    className='inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 font-nav text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'
                                >
                                    Mahsulotlarni ko&apos;rish
                                    <ArrowRight className='h-4 w-4' />
                                </Link>

                                <Link
                                    href='/sevimlilar'
                                    className='inline-flex h-11 items-center rounded-full border border-primary/20 px-6 font-nav text-sm font-medium text-primary transition-colors hover:bg-secondary'
                                >
                                    Sevimlilarni ko&apos;rish
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start'>
                            <div className='space-y-4 lg:col-span-8'>
                                {cart.map((item) => (
                                    <article
                                        key={item.id}
                                        className='flex gap-4 rounded-2xl border bg-card p-4 transition-shadow hover:shadow-sm sm:gap-5 sm:p-5'
                                    >
                                        <div className='relative h-28 w-22 shrink-0 overflow-hidden rounded-xl bg-[#EAE1D9] sm:h-32 sm:w-26'>
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                sizes='104px'
                                                className='object-cover'
                                            />
                                        </div>

                                        <div className='flex min-w-0 flex-1 flex-col justify-between gap-3'>
                                            <div className='flex items-start justify-between gap-3'>
                                                <div className='min-w-0'>
                                                    {item.badge && (
                                                        <span
                                                            className={cn(
                                                                'mb-1.5 inline-block rounded-full px-2.5 py-0.5 font-nav text-[10px] font-medium text-white',
                                                                item.badge ===
                                                                    'Aksiya'
                                                                    ? 'bg-[#A66F53]'
                                                                    : 'bg-[#8D5964]',
                                                            )}
                                                        >
                                                            {item.badge}
                                                        </span>
                                                    )}

                                                    <h2 className='truncate font-product-name text-sm font-medium text-primary sm:text-base'>
                                                        {item.name}
                                                    </h2>

                                                    <div className='mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5'>
                                                        <span className='font-price text-sm font-medium text-primary/80'>
                                                            {formatPrice(
                                                                item.price,
                                                            )}
                                                        </span>

                                                        {item.oldPrice && (
                                                            <span className='font-price text-xs text-primary/45 line-through'>
                                                                {formatPrice(
                                                                    item.oldPrice,
                                                                )}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <button
                                                    type='button'
                                                    onClick={() =>
                                                        removeFromCart(item.id)
                                                    }
                                                    aria-label={`${item.name} ni savatchadan o'chirish`}
                                                    className='inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-primary/55 transition-colors hover:bg-secondary hover:text-primary'
                                                >
                                                    <Trash2 className='h-4 w-4' />
                                                </button>
                                            </div>

                                            <div className='flex flex-wrap items-center justify-between gap-3'>
                                                <div className='inline-flex items-center rounded-full border border-border bg-background p-0.5'>
                                                    <button
                                                        type='button'
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                item.quantity -
                                                                    1,
                                                            )
                                                        }
                                                        aria-label='Miqdorni kamaytirish'
                                                        className='inline-flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary'
                                                    >
                                                        <Minus className='h-3.5 w-3.5' />
                                                    </button>

                                                    <span className='font-price min-w-8 text-center text-sm font-semibold text-primary'>
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        type='button'
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                item.quantity +
                                                                    1,
                                                            )
                                                        }
                                                        aria-label="Miqdorni ko'paytirish"
                                                        className='inline-flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary'
                                                    >
                                                        <Plus className='h-3.5 w-3.5' />
                                                    </button>
                                                </div>

                                                <p className='font-price text-base font-semibold text-primary'>
                                                    {formatPrice(
                                                        item.price *
                                                            item.quantity,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            <aside className='rounded-2xl border bg-card p-6 lg:sticky lg:top-28 lg:col-span-4'>
                                <h2 className='font-logo text-xl font-medium text-primary'>
                                    Buyurtma xulosasi
                                </h2>

                                <div className='mt-5 space-y-3 border-b border-border/70 pb-5 font-nav text-sm'>
                                    <div className='flex items-center justify-between text-primary/75'>
                                        <span>Mahsulotlar ({cartCount} ta)</span>
                                        <span className='font-price font-medium text-primary'>
                                            {formatPrice(
                                                subtotal + totalSavings,
                                            )}
                                        </span>
                                    </div>

                                    {totalSavings > 0 && (
                                        <div className='flex items-center justify-between text-[#A66F53]'>
                                            <span>Chegirma</span>
                                            <span className='font-price font-medium'>
                                                -{formatPrice(totalSavings)}
                                            </span>
                                        </div>
                                    )}

                                    <div className='flex items-center justify-between text-primary/75'>
                                        <span>Yetkazib berish</span>
                                        <span className='font-medium text-primary'>
                                            Kelishiladi
                                        </span>
                                    </div>
                                </div>

                                <div className='mt-5 flex items-baseline justify-between'>
                                    <span className='font-nav text-sm font-medium text-primary'>
                                        Jami summa
                                    </span>
                                    <span className='font-price text-xl font-semibold text-primary'>
                                        {formatPrice(subtotal)}
                                    </span>
                                </div>

                                <form
                                    onSubmit={handleOrderSubmit}
                                    className='mt-6 space-y-3'
                                >
                                    <div>
                                        <label
                                            htmlFor='customer-name'
                                            className='mb-1.5 block font-nav text-xs font-medium text-primary/80'
                                        >
                                            Ismingiz
                                        </label>
                                        <input
                                            id='customer-name'
                                            type='text'
                                            required
                                            value={customerName}
                                            onChange={(e) =>
                                                setCustomerName(e.target.value)
                                            }
                                            placeholder='Masalan: Madina'
                                            className='h-11 w-full rounded-xl border border-border bg-background px-3.5 font-nav text-sm text-primary placeholder:text-primary/40 focus:border-accent focus:outline-none'
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor='customer-phone'
                                            className='mb-1.5 block font-nav text-xs font-medium text-primary/80'
                                        >
                                            Telefon raqamingiz
                                        </label>
                                        <input
                                            id='customer-phone'
                                            type='tel'
                                            required
                                            value={customerPhone}
                                            onChange={(e) =>
                                                setCustomerPhone(e.target.value)
                                            }
                                            placeholder='+998 90 123 45 67'
                                            className='font-price h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-primary placeholder:text-primary/40 focus:border-accent focus:outline-none'
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor='customer-address'
                                            className='mb-1.5 block font-nav text-xs font-medium text-primary/80'
                                        >
                                            Manzil (ixtiyoriy)
                                        </label>
                                        <input
                                            id='customer-address'
                                            type='text'
                                            value={customerAddress}
                                            onChange={(e) =>
                                                setCustomerAddress(
                                                    e.target.value,
                                                )
                                            }
                                            placeholder='Toshkent sh., ...'
                                            className='h-11 w-full rounded-xl border border-border bg-background px-3.5 font-nav text-sm text-primary placeholder:text-primary/40 focus:border-accent focus:outline-none'
                                        />
                                    </div>

                                    <button
                                        type='submit'
                                        className='font-button mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'
                                    >
                                        Buyurtma berish
                                        <ArrowRight className='h-4 w-4' />
                                    </button>
                                </form>
                            </aside>
                        </div>
                    )}
                </Container>
            </main>

            <Footer />
        </>
    );
}
