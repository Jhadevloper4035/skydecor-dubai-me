import { BannerArtwork, PageBreadcrumbs } from "@/components/banners/PageBanners";
import Contact2 from "@/components/otherPages/Contact2";
import { contactDetails } from "@/data/contactDetails";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Contact skydecor Dubai",
  description:
    "Contact skydecor Dubai for HPL samples, product information, catalogues, and project support across the UAE.",
};

export default function ContactPage() {
  return (
    <>
      <div className="page-title product-listing-banner">
        <BannerArtwork desktop="/images/banners/product-desktop.jpeg" tablet="/images/banners/product-tablet.jpeg" mobile="/images/banners/product-mobile.jpeg" />
        <div className="product-listing-banner__content">
          <div className="container-full">
            <div className="row">
              <div className="col-12">
                <h1 className="heading text-start">Contact Us</h1>
                <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-start">
                  <li>
                    <Link className="link" href="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <i className="icon-arrRight" />
                  </li>
                  <li>Contact Us</li>
                </PageBreadcrumbs>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Contact2 />
      <iframe
        src={contactDetails.mapEmbedUrl}
        title="skydecor Dubai location"
        width={600}
        height={450}
        style={{ border: 0, width: "100%" }}
        allowFullScreen=""
        loading="lazy"
      />
    </>
  );
}
