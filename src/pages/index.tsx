import BannerSection from "@/components/BannerSection";
import CategorySection from "@/components/CategorySection";
import NewsletterSection from "@/components/NewsLetterSection";
import { PageWrapper } from "@/components/PageWrapper";
import ProductsSection from "@/components/ProductSection";

export default function Home(){
    return (
        <PageWrapper.Root>
            <PageWrapper.Header />
            
            <PageWrapper.Content>
                <BannerSection />
                <CategorySection />
                <ProductsSection />
                <NewsletterSection />
            </PageWrapper.Content>
        </PageWrapper.Root>
    )
}