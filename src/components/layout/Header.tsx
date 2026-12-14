'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { NAV_LINKS, SITE_CONFIG } from '@/config/site';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

interface HeaderProps {
    cartCount?: number;
    wishlistCount?: number;
}

export function Header({
    cartCount: cartCountProp,
    wishlistCount: wishlistCountProp,
}: HeaderProps) {
    const pathname = usePathname();
    const { cartCount: storeCartCount, wishlistCount: storeWishlistCount } =
        useStore();
    const cartCount = cartCountProp ?? storeCartCount;
    const wishlistCount = wishlistCountProp ?? storeWishlistCount;

    const [activeHash, setActiveHash] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const syncActiveHash = () => {
            setActiveHash(
                window.location.hash ? `/${window.location.hash}` : '',
            );
        };

        syncActiveHash();

        window.addEventListener('hashchange', syncActiveHash);

        return () => {
            window.removeEventListener('hashchange', syncActiveHash);
        };
    }, [pathname]);

    useEffect(() => {
        if (!mobileMenuOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () => {
            window.removeEventListener('keydown', handleEscape);
        };
    }, [mobileMenuOpen]);

    const isLinkActive = (href: string) => {
        if (href === '/') {
            return pathname === '/' && activeHash === '';
        }

        if (href.startsWith('/#')) {
            return pathname === '/' && activeHash === href;
        }

        return pathname === href;
    };

    const handleNavClick = (href: string) => {
        setActiveHash(href.startsWith('/#') ? href : '');
        setMobileMenuOpen(false);

        if (pathname === '/') {
            if (href === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            if (href.startsWith('/#')) {
                const targetId = href.slice(2);
                requestAnimationFrame(() => {
                    document
                        .getElementById(targetId)
                        ?.scrollIntoView({ behavior: 'smooth' });
                });
            }
        }
    };

    return (
        <header className='sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md'>
            <Container className='relative z-10 flex h-16 items-center justify-between gap-1 sm:gap-3 md:h-20'>
                <Link
                    href='/'
                    onClick={() => handleNavClick('/')}
                    aria-label='Bosh sahifa'
                    className='group flex min-w-0 shrink-0 touch-manipulation items-center gap-2 sm:gap-2.5'
                >
                    <span className='relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-primary/15 transition-transform duration-200 group-hover:scale-[1.03] sm:h-9 sm:w-9'>
                        <Image
                            src='/logo.jpg'
                            alt={SITE_CONFIG.fullName}
                            fill
                            sizes='(max-width: 640px) 32px, 36px'
                            priority
                            className='object-cover'
                        />
                    </span>
                    <span className='font-nav text-[20px] font-semibold leading-none tracking-normal text-primary sm:text-[22px]'>
                        {SITE_CONFIG.name}
                    </span>
                </Link>

                <nav
                    aria-label='Asosiy navigatsiya'
                    className='font-nav hidden items-center gap-6 md:flex lg:gap-10'
                >
                    {NAV_LINKS.map((item) => {
                        const active = isLinkActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => handleNavClick(item.href)}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'relative py-1 text-[14px] transition-colors duration-200 lg:text-[15px]',
                                    active
                                        ? 'font-medium text-primary'
                                        : 'font-normal text-primary/75 hover:text-primary',
                                )}
                            >
                                {item.label}

                                <span
                                    aria-hidden='true'
                                    className={cn(
                                        'absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-primary transition-transform duration-200',
                                        active ? 'scale-x-100' : 'scale-x-0',
                                    )}
                                />
                            </Link>
                        );
                    })}
                </nav>

                <div className='relative z-10 flex shrink-0 items-center gap-0.5 sm:gap-1.5'>
                    <Link
                        href='/#romollar'
                        onClick={() => handleNavClick('/#romollar')}
                        aria-label='Qidirish'
                        className='inline-flex h-9 w-9 touch-manipulation items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary sm:h-10 sm:w-10'
                    >
                        <Search
                            className='h-[19px] w-[19px] sm:h-5 sm:w-5'
                            strokeWidth={1.65}
                        />
                    </Link>

                    <Link
                        href='/sevimlilar'
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label={`Sevimlilar (${wishlistCount} ta mahsulot)`}
                        className='relative inline-flex h-9 w-9 touch-manipulation items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary sm:h-10 sm:w-10'
                    >
                        <Heart
                            className='pointer-events-none h-[19px] w-[19px] sm:h-5 sm:w-5'
                            strokeWidth={1.65}
                        />

                        {wishlistCount > 0 && (
                            <span className='font-price pointer-events-none absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold leading-none text-accent-foreground'>
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <Link
                        href='/savatcha'
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label={`Savatcha (${cartCount} ta mahsulot)`}
                        className='relative inline-flex h-9 w-9 touch-manipulation items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary sm:h-10 sm:w-10'
                    >
                        <ShoppingCart
                            className='pointer-events-none h-[19px] w-[19px] sm:h-5 sm:w-5'
                            strokeWidth={1.65}
                        />

                        <span className='font-price pointer-events-none absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground'>
                            {cartCount}
                        </span>
                    </Link>

                    <button
                        type='button'
                        aria-label={
                            mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'
                        }
                        aria-expanded={mobileMenuOpen}
                        aria-controls='mobile-navigation'
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        className='inline-flex h-9 w-9 touch-manipulation items-center justify-center rounded-full text-primary transition-colors hover:bg-secondary md:hidden sm:h-10 sm:w-10'
                    >
                        {mobileMenuOpen ? (
                            <X
                                className='pointer-events-none h-5 w-5'
                                strokeWidth={1.75}
                            />
                        ) : (
                            <Menu
                                className='pointer-events-none h-5 w-5'
                                strokeWidth={1.75}
                            />
                        )}
                    </button>
                </div>
            </Container>

            {mobileMenuOpen && (
                <div
                    id='mobile-navigation'
                    className='border-t border-border/70 bg-background md:hidden'
                >
                    <Container className='py-3'>
                        <nav
                            aria-label='Mobil navigatsiya'
                            className='font-nav flex flex-col gap-1'
                        >
                            {NAV_LINKS.map((item) => {
                                const active = isLinkActive(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() =>
                                            handleNavClick(item.href)
                                        }
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={cn(
                                            'touch-manipulation rounded-lg px-3 py-3 text-sm transition-colors sm:text-[15px]',
                                            active
                                                ? 'bg-secondary font-medium text-primary'
                                                : 'text-primary/80 hover:bg-secondary/60 hover:text-primary',
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </Container>
                </div>
            )}
        </header>
    );
}
