import { BannerArtwork, PageBreadcrumbs } from "@/components/banners/PageBanners";
import PrivacyPolicy from "@/components/otherPages/PrivacyPolicy";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | skydecor Dubai",
  description:
    "Learn how skydecor Dubai collects and uses personal information through its website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="page-title product-listing-banner">
        <BannerArtwork desktop="/images/banners/product-desktop.jpeg" tablet="/images/banners/product-tablet.jpeg" mobile="/images/banners/product-mobile.jpeg" />
        <div className="product-listing-banner__content">
          <div className="container-full">
            <div className="row">
              <div className="col-12">
                <h1 className="heading text-start">Privacy Policy</h1>
                <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-start">
                  <li>
                    <Link className="link" href="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <i className="icon-arrRight" />
                  </li>
                  <li>Privacy Policy</li>
                </PageBreadcrumbs>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PrivacyPolicy />
    </>
  );
}
