"use client";

import Image from "next/image";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import { useEffect, useRef } from "react";
import WhyChooseUs from "@/components/WhyChooseUs";
import DirectorSection from "@/components/otherPages/DirectorSection";

const companyStory = [
  "In 2024, Skydecor established its warehouse in Dubai to serve customers across the UAE and Middle East with premium PVC, Acrylic, and Decorative HPL solutions. With a focus on quality, timely delivery, and exceptional service, we offer a diverse range of modern designs and timeless finishes for architects, interior designers, furniture manufacturers, and industry professionals.",
];

const commitments = [
  {
    title: "Our Mission",
    text: "To transform spaces through innovative, high-quality surface solutions that bring together design, functionality and durability. We strive to make global design possibilities accessible while creating lasting value for our customers and partners.",
  },
  {
    title: "Our Vision",
    text: "To become a globally recognised leader in decorative surface solutions, setting new benchmarks in design, innovation, quality and responsible manufacturing while inspiring people to own their spaces.",
  },
  {
    title: "Core Values",
    text: "At Skydecor, we believe in innovation, quality and responsibility. We continuously push boundaries through design and technology, maintain the highest standards in our products and processes, and embrace sustainable manufacturing practices. Guided by trust, transparency and customer commitment, we strive to create lasting value and inspire better spaces.",
  },
];

const manufacturingGallery = [
  {
    src: "/images/warehouse/1.jpeg",
    alt: "skydecor warehouse team loading laminate sheets for delivery",
  },
  {
    src: "/images/warehouse/2.jpeg",
    alt: "Laminate sheets being loaded onto a skydecor delivery vehicle",
  },
  {
    src: "/images/warehouse/3.jpeg",
    alt: "Entrance to the skydecor warehouse in Dubai",
  },
  {
    src: "/images/warehouse/4.jpeg",
    alt: "Laminate sheets being prepared for dispatch at the skydecor warehouse",
  },
  {
    src: "/images/warehouse/5.jpeg",
    alt: "Laminate racks and packaged stock inside the skydecor warehouse",
  },
  {
    src: "/images/warehouse/6.jpeg",
    alt: "Laminate racks and packaged stock inside the skydecor warehouse",
  },
  {
    src: "/images/warehouse/7.jpeg",
    alt: "Organized laminate sheet storage racks at the skydecor warehouse",
  },
  {
    src: "/images/warehouse/8.jpeg",
    alt: "Packaged inventory inside the skydecor warehouse",
  },
  {
    src: "/images/warehouse/9.jpeg",
    alt: "Warehouse operations office at the skydecor Dubai facility",
  },
];

const aboutBenefits = [
  {
    icon: "fa-link",
    title: "Design & Material Expertise",
    description:
      "A diverse range of decorative surfaces crafted with a focus on design, precision and quality.",
  },
  {
    icon: "fa-gears",
    title: "Advanced Manufacturing",
    description:
      "Modern machinery, skilled teams and stringent quality checks ensure consistent product standards.",
  },
  {
    icon: "fa-globe",
    title: "Regional & Global Reach",
    description:
      "Our Dubai warehouse strengthens our regional presence and supports customers across the Middle East and international markets.",
  },
  {
    icon: "fa-shield-halved",
    title: "Made for Everyday Use",
    description:
      "Durable, easy-to-maintain surfaces designed to meet everyday functional needs.",
  },
  {
    icon: "fa-house",
    title: "Versatile Applications",
    description:
      "Our surface solutions bring style and functionality to furniture, kitchens, wall panels and more.",
  },
  {
    icon: "fa-leaf",
    title: "Sustainability in Focus",
    description:
      "We are committed to responsible manufacturing and practices that support healthier indoor environments.",
  },
];

export default function About() {
  const lightboxRef = useRef(null);

  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: ".sd-about-manufacturing__gallery",
      children: "a",
      pswpModule: () => import("photoswipe"),
    });

    lightbox.init();
    lightboxRef.current = lightbox;

    return () => {
      lightbox.destroy();
      lightboxRef.current = null;
    };
  }, []);

  return (
    <>
      <section className="flat-spacing sd-about-story">
        <div className="container wow fadeInUp" data-wow-delay="0s">
          <div className="tf-grid-layout md-col-2 radius-20 gap-0 overflow-hidden sd-about-story__card">
            <div className="image-100 sd-about-story__image">
              <Image
                src="/images/about-us-image-1.jpg"
                alt="skydecor HPL in a contemporary interior"
                width={906}
                height={1000}
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>

            <div className="banner-text style-2 mb-0 sd-about-story__content">
              <div className="box-title">
                <p className="text-btn-uppercase">HPL made for better surfaces</p>
                <h2 className="banner-heading">
                 About Skydecor
                </h2>
              </div>

              <div className="sd-about-story__copy">
                {companyStory.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <DirectorSection />

      <section className="sd-about-commitments">
        <div className="container wow fadeInUp" data-wow-delay="0.1s">
          <div className="sd-about-section-head sd-about-section-head--light sd-about-section-head--centered">
            <h2>Our Purpose &amp; Principles</h2>
            <span
              aria-hidden="true"
              className="sd-about-section-head__divider"
            />
          </div>

          <div className="sd-about-commitments__grid">
            {commitments.map((item) => (
              <article className="sd-about-commitment" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="flat-spacing sd-about-manufacturing">
        <div className="container wow fadeInUp" data-wow-delay="0.2s">
          <div className="sd-about-manufacturing__intro sd-about-section-head--centered">
            <div>
              <p className="sd-about-eyebrow">Manufacturing</p>
              <h2>Precision at Every Stage</h2>
              <span
                aria-hidden="true"
                className="sd-about-section-head__divider"
              />
              <p className="sd-about-manufacturing__description">
                Advanced manufacturing facilities, skilled professionals and
                stringent quality checks ensure precision, consistency and
                dependable product quality at every stage of production.
              </p>
            </div>
          </div>

          <div className="sd-about-manufacturing__gallery">
            {manufacturingGallery.map((image, index) => (
              <a
                className="sd-about-manufacturing__gallery-item"
                href={image.src}
                key={image.src}
                data-pswp-width="1280"
                data-pswp-height="960"
                target="_blank"
                rel="noreferrer"
                aria-label={`Open manufacturing unit gallery image ${index + 1}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                />
                <span
                  className="sd-about-manufacturing__gallery-zoom"
                  aria-hidden="true"
                >
                  <i className="fa-solid fa-magnifying-glass-plus" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs
        heading="What Makes skydecor Different"
        intro="Established in 2016, skydecor combines design-led surfaces, advanced manufacturing, and a Dubai warehouse serving customers across the Middle East and global markets."
        benefits={aboutBenefits}
      />
    </>
  );
}
