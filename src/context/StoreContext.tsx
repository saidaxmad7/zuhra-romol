'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from 'react';
import type { StaticImageData } from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, ShoppingBag, X } from 'lucide-react';

export interface StoreProduct {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    image: StaticImageData | string;
    badge?: 'Yangi' | 'Aksiya';
}

export interface CartItem extends StoreProduct {
    quantity: number;
}

interface ToastState {
    id: number;
    title: string;
    subtitle?: string;
}

interface StoreContextValue {
    cart: CartItem[];
    wishlist: StoreProduct[];
    cartCount: number;
    wishlistCount: number;
    addToCart: (product: StoreProduct) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
    toggleWishlist: (product: StoreProduct) => void;
    removeFromWishlist: (id: number) => void;
    clearWishlist: () => void;
    isInCart: (id: number) => boolean;
    isInWishlist: (id: number) => boolean;
    showToast: (title: string, subtitle?: string) => void;
}

const CART_STORAGE_KEY = 'zuhra_romol_cart_v1';
const WISHLIST_STORAGE_KEY = 'zuhra_romol_wishlist_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

function createStorageStore<T>(key: string, emptyValue: T[]) {
    let cachedRaw: string | null = null;
    let cachedSnapshot: T[] = emptyValue;
    const listeners = new Set<() => void>();

    const read = (): T[] => {
        if (typeof window === 'undefined') return emptyValue;
        try {
            const raw = window.localStorage.getItem(key);
            if (raw === cachedRaw) return cachedSnapshot;
            cachedRaw = raw;
            if (!raw) {
                cachedSnapshot = emptyValue;
                return cachedSnapshot;
            }
            const parsed = JSON.parse(raw);
            cachedSnapshot = Array.isArray(parsed)
                ? (parsed as T[])
                : emptyValue;
            return cachedSnapshot;
        } catch {
            return emptyValue;
        }
    };

    const write = (next: T[]) => {
        if (typeof window === 'undefined') return;
        try {
            const raw = JSON.stringify(next);
            cachedRaw = raw;
            cachedSnapshot = next;
            window.localStorage.setItem(key, raw);
        } catch {
            cachedSnapshot = next;
        }
        listeners.forEach((listener) => listener());
    };

    const subscribe = (listener: () => void) => {
        listeners.add(listener);
        const onStorage = (event: StorageEvent) => {
            if (event.key === key) {
                cachedRaw = null;
                listener();
            }
        };
        window.addEventListener('storage', onStorage);
        return () => {
            listeners.delete(listener);
            window.removeEventListener('storage', onStorage);
        };
    };

    const getServerSnapshot = () => emptyValue;

    return { read, write, subscribe, getServerSnapshot };
}

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: StoreProduct[] = [];

const cartStore = createStorageStore<CartItem>(CART_STORAGE_KEY, EMPTY_CART);
const wishlistStore = createStorageStore<StoreProduct>(
    WISHLIST_STORAGE_KEY,
    EMPTY_WISHLIST,
);

export function StoreProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const cart = useSyncExternalStore(
        cartStore.subscribe,
        cartStore.read,
        cartStore.getServerSnapshot,
    );
    const wishlist = useSyncExternalStore(
        wishlistStore.subscribe,
        wishlistStore.read,
        wishlistStore.getServerSnapshot,
    );

    const [toast, setToast] = useState<ToastState | null>(null);
    const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (!window.location.hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
    }, [pathname]);

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) {
                clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    const dismissToast = useCallback(() => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
            toastTimerRef.current = null;
        }
        setToast(null);
    }, []);

    const showToast = useCallback((title: string, subtitle?: string) => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }
        setToast({
            id: Date.now(),
            title,
            subtitle,
        });
        toastTimerRef.current = setTimeout(() => {
            setToast(null);
            toastTimerRef.current = null;
        }, 3200);
    }, []);

    const addToCart = useCallback(
        (product: StoreProduct) => {
            const current = cartStore.read();
            const existing = current.find((item) => item.id === product.id);
            const next = existing
                ? current.map((item) =>
                      item.id === product.id
                          ? { ...item, quantity: item.quantity + 1 }
                          : item,
                  )
                : [...current, { ...product, quantity: 1 }];
            cartStore.write(next);
            showToast(
                `${product.name} savatchaga qo'shildi`,
                "Savatchada ko'rish va buyurtma berish mumkin",
            );
        },
        [showToast],
    );

    const removeFromCart = useCallback((id: number) => {
        const current = cartStore.read();
        cartStore.write(current.filter((item) => item.id !== id));
    }, []);

    const updateQuantity = useCallback((id: number, quantity: number) => {
        const current = cartStore.read();
        if (quantity <= 0) {
            cartStore.write(current.filter((item) => item.id !== id));
            return;
        }
        cartStore.write(
            current.map((item) =>
                item.id === id ? { ...item, quantity } : item,
            ),
        );
    }, []);

    const clearCart = useCallback(() => {
        cartStore.write([]);
    }, []);

    const toggleWishlist = useCallback((product: StoreProduct) => {
        const current = wishlistStore.read();
        const exists = current.some((item) => item.id === product.id);
        wishlistStore.write(
            exists
                ? current.filter((item) => item.id !== product.id)
                : [...current, product],
        );
    }, []);

    const removeFromWishlist = useCallback((id: number) => {
        const current = wishlistStore.read();
        wishlistStore.write(current.filter((item) => item.id !== id));
    }, []);

    const clearWishlist = useCallback(() => {
        wishlistStore.write([]);
    }, []);

    const isInCart = useCallback(
        (id: number) => cart.some((item) => item.id === id),
        [cart],
    );

    const isInWishlist = useCallback(
        (id: number) => wishlist.some((item) => item.id === id),
        [wishlist],
    );

    const cartCount = useMemo(
        () => cart.reduce((sum, item) => sum + item.quantity, 0),
        [cart],
    );

    const wishlistCount = wishlist.length;

    const value = useMemo<StoreContextValue>(
        () => ({
            cart,
            wishlist,
            cartCount,
            wishlistCount,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            toggleWishlist,
            removeFromWishlist,
            clearWishlist,
            isInCart,
            isInWishlist,
            showToast,
        }),
        [
            cart,
            wishlist,
            cartCount,
            wishlistCount,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            toggleWishlist,
            removeFromWishlist,
            clearWishlist,
            isInCart,
            isInWishlist,
            showToast,
        ],
    );

    return (
        <StoreContext.Provider value={value}>
            {children}

            {toast && (
                <div
                    role='status'
                    aria-live='polite'
                    className='pointer-events-none fixed inset-x-0 top-4 z-[100] flex justify-center px-4'
                >
                    <div className='pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl border border-primary/15 bg-primary px-4 py-3 text-primary-foreground shadow-lg shadow-primary/15'>
                        <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground'>
                            <Check className='h-4 w-4' strokeWidth={2.2} />
                        </span>

                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-nav text-sm font-medium'>
                                {toast.title}
                            </p>
                            {toast.subtitle && (
                                <p className='truncate font-nav text-xs text-primary-foreground/75'>
                                    {toast.subtitle}
                                </p>
                            )}
                        </div>

                        <Link
                            href='/savatcha'
                            onClick={dismissToast}
                            className='inline-flex shrink-0 items-center gap-1.5 rounded-full bg-card px-3 py-1.5 font-nav text-xs font-semibold text-primary transition-colors hover:bg-secondary'
                        >
                            <ShoppingBag className='h-3.5 w-3.5' />
                            Savatcha
                        </Link>

                        <button
                            type='button'
                            onClick={dismissToast}
                            aria-label='Xabarni yopish'
                            className='inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-primary-foreground/70 transition-colors hover:bg-white/10 hover:text-primary-foreground'
                        >
                            <X className='h-4 w-4' />
                        </button>
                    </div>
                </div>
            )}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
}
