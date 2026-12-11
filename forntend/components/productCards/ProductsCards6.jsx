"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { useContextElement } from "@/context/Context";
import { getProductDetailHref } from "@/lib/productsApi";
export default function ProductsCards6({ product }) {
  const [currentImage, setCurrentImage] = useState(product.imgSrc);
  const productHref = getProductDetailHref(product);

  const {
    addToCompareItem,
    isAddedtoCompareItem,
    setQuickViewItem,
  } = useContextElement();

  useEffect(() => {
    setCurrentImage(product.imgSrc);
  }, [product]);
  return (
    <div
      className="card-product style-list"
    >
      <div className="card-product-wrapper">
        <Link href={productHref} className="product-img">
          <Image
            loading="lazy"
            decoding="async"
            className="lazyload img-product"
            src={currentImage}
            alt={product.title}
            width={600}
            height={800}
          />
          <Image
            loading="lazy"
            decoding="async"
            className="lazyload img-hover"
            src={product.imgHover}
            alt={product.title}
            width={600}
            height={800}
          />
        </Link>
      </div>
      <div className="card-product-info">
        <Link href={productHref} className="title link">
          {product.title}
        </Link>
        <div className="variant-wrap-list">
          <div className="list-product-btn">
            <a
              href="#compare"
              data-bs-toggle="offcanvas"
              aria-controls="compare"
              onClick={() => addToCompareItem(product.id)}
              className="box-icon compare btn-icon-action"
            >
              <span className="icon icon-gitDiff" />
              <span className="tooltip">
                {" "}
                {isAddedtoCompareItem(product.id)
                  ? "Already compared"
                  : "Compare"}
              </span>
            </a>
            <a
              href="#quickView"
              onClick={() => setQuickViewItem(product)}
              data-bs-toggle="modal"
              className="box-icon quickview tf-btn-loading"
            >
              <span className="icon icon-eye" />
              <span className="tooltip">Quick View</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
