import CategorySection from "@/components/homes/Banner";
import Hero from "@/components/homes/Hero";
import Products from "@/components/common/Products3";
import OurServices from "@/components/OurServices";
import CtaBox from "@/components/CtaBox";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutUs from "@/components/AboutUs";
import VideoSection from "@/components/VideoSection";
import { contactDetails } from "@/data/contactDetails";

export const metadata = {
  metadataBase: new URL("https://skydecor.me"),
  alternates: { canonical: "/" },
  title: "Premium Decorative Surfaces | skydecor Dubai",
  description:
    "Explore skydecor decorative HPL, panels, boards, and interior surface solutions for residential and commercial projects across the UAE.",
  openGraph: {
    title: "Premium Decorative Surfaces | skydecor Dubai",
    description:
      "Explore skydecor decorative HPL, panels, boards, and interior surface solutions for residential and commercial projects across the UAE.",
    type: "website",
    siteName: "skydecor Dubai",
    url: "/",
    images: [
      {
        url: "/images/banners/hero-banner.jpeg",
        alt: "Skydecor decorative interior surfaces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/banners/hero-banner.jpeg"],
    title: "Premium Decorative Surfaces | skydecor Dubai",
    description:
      "Explore skydecor decorative HPL, panels, boards, and interior surface solutions for residential and commercial projects across the UAE.",
  },
};

async function getHomeSlides() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000/api/v1";
  try {
    const slides = [];
    let page = 1;
    let pages = 1;
    while (page <= pages) {
      const response = await fetch(`${baseUrl}/home-slides?limit=100&page=${page}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`Home slides request failed: ${response.status}`);
      const payload = await response.json();
      slides.push(...payload.data.slides);
      pages = payload.pagination.pages;
      page += 1;
    }
    return slides;
  } catch (error) {
    console.error("Unable to load homepage slides:", error.message);
    return [];
  }
}

export default async function Home() {
  const slides = await getHomeSlides();
  const firstSlide = slides[0];
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Skydecor International General Trading LLC",
    url: "https://skydecor.me",
    telephone: contactDetails.phones[0].label,
    email: contactDetails.emails[0].label,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactDetails.addresses[0].value,
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    sameAs: contactDetails.socialLinks
      .filter((link) => link.className !== "social-whatsapp")
      .map((link) => link.href),
  };
  return (
    <main className="sd-homepage">
      {firstSlide && <>
        <link rel="preload" as="image" href={firstSlide.mobileImgSrc || firstSlide.tabletImgSrc || firstSlide.imgSrc} media="(max-width: 767px)" />
        <link rel="preload" as="image" href={firstSlide.tabletImgSrc || firstSlide.imgSrc} media="(min-width: 768px) and (max-width: 1024px)" />
        <link rel="preload" as="image" href={firstSlide.imgSrc} media="(min-width: 1025px)" />
      </>}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <h1 className="visually-hidden">
        Decorative HPL and Interior Surfaces in Dubai
      </h1>
      <Hero slides={slides} />
      <CategorySection buttonClass="btn-default" />
      <Products
        parentClass="flat-spacing sd-home-products"
        buttonClass="btn-default"
      />
      <VideoSection />
      <AboutUs />
      <OurServices />
      <CtaBox />
      <WhyChooseUs />
    </main>
  );
}
