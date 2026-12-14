import { Categories } from '@/components/home/Categories';
import { Features } from '@/components/home/Features';
import { Hero } from '@/components/home/Hero';
import { PopularProducts } from '@/components/home/PopularProducts';
import { PromotionalBanner } from '@/components/home/PromotionalBanner';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

export default function Home() {
    return (
        <>
            <Header />

            <main className='flex-1'>
                <Hero />
                <Categories />
                <PopularProducts />
                <PromotionalBanner />
                <Features />
            </main>
            <Footer />
        </>
    );
}
