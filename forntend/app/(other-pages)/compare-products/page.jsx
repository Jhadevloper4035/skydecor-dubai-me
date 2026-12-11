import { BannerBackground, PageBreadcrumbs } from "@/components/banners/PageBanners";
import ProductCompare from "@/components/otherPages/ProductCompare";
import Link from "next/link";
import React from "react";

export default function CompareProductsPage() {
  return (
    <>
      <BannerBackground>
        <div className="container">
          <h3 className="heading text-center">Compare Products</h3>
          <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-center">
            <li>
              <Link className="link" href={`/`}>
                Home
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>
              <Link className="link" href={`/products`}>
                Shop
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>Compare</li>
          </PageBreadcrumbs>
        </div>
      </BannerBackground>
      <ProductCompare />

    </>
  );
}
