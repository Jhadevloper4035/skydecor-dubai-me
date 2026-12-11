"use client";
import ProductCard1 from "@/components/productCards/ProductCard1";
import { getProductsFromApi, localProducts } from "@/lib/productsApi";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const titleize = (value = "") =>
  String(value)
    .trim()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const normalizeKey = (value = "") =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

const getProductCollection = (product = {}) => {
  const productType = normalizeKey(product.productTypeSlug || product.productType);
  const category = normalizeKey(product.categorySlug || product.category);

  if (productType === "decorative-hpl" && category) {
    return {
      key: category,
      label: titleize(product.category || product.categorySlug),
      href: `/products/product-type/decorative-hpl/category/${category}`,
    };
  }

  return {
    key: productType,
    label: titleize(product.productType || product.productTypeSlug || "Products"),
    href: productType
      ? `/products/product-type/${productType}`
      : "/products",
  };
};

export default function Products3({ parentClass = "flat-spacing-3", buttonClass = "btn-line" }) {
  const [products, setProducts] = useState(localProducts);
  const [status, setStatus] = useState("loading");
  const [activeTabKey, setActiveTabKey] = useState("");

  useEffect(() => {
    let isMounted = true;

    getProductsFromApi({ limit: 1000, isActive: true }).then((apiProducts) => {
      if (isMounted) {
        setProducts(apiProducts || []);
        setStatus(apiProducts ? "succeeded" : "failed");
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const tabs = useMemo(() => {
    const collectionMap = new Map();

    products.forEach((product) => {
      const collection = getProductCollection(product);
      const { key } = collection;
      if (!key) return;

      const existingTab = collectionMap.get(key) || {
        ...collection,
        products: [],
      };

      existingTab.products.push(product);
      collectionMap.set(key, existingTab);
    });

    return Array.from(collectionMap.values()).sort((left, right) =>
      left.label.localeCompare(right.label)
    );
  }, [products]);

  useEffect(() => {
    if (!tabs.length) return;

    if (!activeTabKey || !tabs.some((tab) => tab.key === activeTabKey)) {
      setActiveTabKey(tabs[0].key);
    }
  }, [activeTabKey, tabs]);

  const activeTab = tabs.find((tab) => tab.key === activeTabKey) || tabs[0];
  const filteredProducts = activeTab?.products.slice(0, 8) || [];

  return (
    <section className={parentClass}>
      <div className="container">
        <div className="heading-section text-center product-range-intro">
          <h3 className="heading wow fadeInUp">Our Product Range</h3>
          <span
            aria-hidden="true"
            className="product-range-intro__divider wow fadeInUp"
            data-wow-delay="0.1s"
          />
          <div className="product-range-intro__copy">
            <p className="subheading text-secondary wow fadeInUp" data-wow-delay="0.2s">
              Discover decorative HPL surfaces in contemporary colours, textures,
              and finishes for every interior vision.
              Browse our Ambience and Design Master collections for materials
              that balance lasting performance with a refined, modern look.
            </p>
          </div>
        </div>
        <div className="flat-animate-tab wow fadeInUp" data-wow-delay="0.4s">
          {status === "loading" && <p role="status">Loading products...</p>}
          {status === "failed" && <p role="alert">Unable to load products. Please try again later.</p>}
          {status === "succeeded" && products.length === 0 && <p>No products found.</p>}
          <ul className="tab-product justify-content-sm-center" role="tablist">
            {tabs.map((tab) => (
              <li key={tab.key} className="nav-tab-item">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab?.key === tab.key}
                  className={`sd-tab-button ${
                    activeTab?.key === tab.key ? "active" : ""
                  }`}
                  onClick={() => setActiveTabKey(tab.key)}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="tab-content">
            <div
              className="tab-pane active show tabFilter filtered"
              role="tabpanel"
            >
              <div className="tf-grid-layout tf-col-2 lg-col-3 xl-col-4">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product._id || product.id || product.productCode || index}
                    className="wow fadeInUp"
                    data-wow-delay={`${index * 0.1}s`}
                  >
                    <ProductCard1 product={product} />
                  </div>
                ))}
              </div>
              <div className="sec-btn text-center">
                <Link
                  href={activeTab?.href || "/products"}
                  className={buttonClass}
                >
                  View All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
