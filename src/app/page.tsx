import { FAQ } from "@/components/faq";
import { FeatureGrid } from "@/components/feature-grid";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Layout } from "@/components/layout";
import { ScreenshotGallery } from "@/components/screenshot-gallery";
import { SectionReveal } from "@/components/section-reveal";

export default function Home() {
  return (
    <Layout>
      <SectionReveal>
        <Hero />
      </SectionReveal>
      <SectionReveal delay={0.05}>
        <FeatureGrid />
      </SectionReveal>
      <SectionReveal delay={0.08}>
        <HowItWorks />
      </SectionReveal>
      <SectionReveal delay={0.1}>
        <ScreenshotGallery />
      </SectionReveal>
      <SectionReveal delay={0.12}>
        <FAQ />
      </SectionReveal>
      <Footer />
    </Layout>
  );
}
