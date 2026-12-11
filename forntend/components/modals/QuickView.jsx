"use client";
import React, { useState } from "react";
import Grid5 from "../productDetails/grids/Grid5";
import { useContextElement } from "@/context/Context";

export default function QuickView() {
  const [activeColor, setActiveColor] = useState("gray");
  
  const {
    quickViewItem,
  } = useContextElement();

  return (
    <div className="modal fullRight fade modal-quick-view" id="quickView">
      <div className="modal-dialog">
        <div className="modal-content">
          <Grid5
            images={quickViewItem.images?.length ? quickViewItem.images : [quickViewItem.imgSrc]}
            productName={quickViewItem.productName || quickViewItem.title}
            activeColor={activeColor}
            setActiveColor={setActiveColor}
          />
          <div className="wrap mw-100p-hidden">
            <div className="header">
              <h5 className="title">{quickViewItem.productType}</h5>
              <span
                className="icon-close icon-close-popup"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="tf-product-info-list">
              <div className="tf-product-info-heading">
                <div className="tf-product-info-name">
                  <div className="text text-btn-uppercase">{quickViewItem.category}</div>
                  <h3 className="name">{quickViewItem.productName || quickViewItem.title}</h3>
                </div>
              </div>
              <div className="tf-product-info-choose-option">

                <div>
                  <div className="tf-product-info-by-btn mb_10">
                    <a
                      href={`/product-detail/${quickViewItem.productCodeSlug || quickViewItem._id || quickViewItem.id}`}
                      className="btn-style-2 flex-grow-1 text-btn-uppercase fw-6"
                      data-bs-dismiss="modal"
                    >
                      <i className="far fa-eye me-2" />
                      View Product
                    </a>
                  </div>
                  {quickViewItem.pdfUrlPath && (
                    <a
                      href={quickViewItem.pdfUrlPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="btn-style-3 text-btn-uppercase"
                    >
                      <i className="far fa-file-pdf me-2" />
                      Download PDF
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
