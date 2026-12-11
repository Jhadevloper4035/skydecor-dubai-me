import { BannerArtwork, PageBreadcrumbs } from "@/components/banners/PageBanners";
import Link from "next/link";
import About from "@/components/otherPages/About";

export const metadata = {
  title: "About Us | Decorative Surface Solutions",
  description:
    "Learn about skydecor and our decorative HPL, panels, and interior surface solutions for residential and commercial projects.",
};

export default function AboutUsPage() {
  return (
    <>
      <div className="page-title product-listing-banner">
        <BannerArtwork desktop="/images/banners/product-desktop.jpeg" tablet="/images/banners/product-tablet.jpeg" mobile="/images/banners/product-mobile.jpeg" />
        <div className="product-listing-banner__content">
          <div className="container-full">
            <div className="row">
              <div className="col-12">
                <h1 className="heading text-start">About Us</h1>
                <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-start">
                  <li>
                    <Link className="link" href="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <i className="icon-arrRight" />
                  </li>
                  <li>About Us</li>
                </PageBreadcrumbs>
              </div>
            </div>
          </div>
        </div>
      </div>
      <About />
    </>
  );
}
