"use client";

import { createContext, Fragment, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BannerContext = createContext(null);

export function PageBannerProvider({ children }) {
  const pathname = usePathname();
  const [result, setResult] = useState(null);
  const [existingBannerPath, setExistingBannerPath] = useState(null);

  useEffect(() => {
    setExistingBannerPath(document.querySelector("#wrapper .page-title") ? pathname : null);
    if (!pathname || pathname === "/") return;
    const controller = new AbortController();
    fetch(`/api/v1/page-banners/lookup?path=${encodeURIComponent(pathname)}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Banner request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => setResult({ pathname, banner: data.data?.banner || null }))
      .catch((error) => {
        if (error.name !== "AbortError") console.error("Unable to load page banner:", error);
      });
    return () => controller.abort();
  }, [pathname]);

  const banner = result?.pathname === pathname ? result.banner : null;
  const showStandalone = pathname !== "/" && banner && existingBannerPath !== pathname;

  return (
    <BannerContext.Provider value={banner}>
      {showStandalone && (
        <div className="page-title product-listing-banner">
          <BannerArtwork />
          {!pathname.startsWith("/product-detail/") && banner.breadcrumbs?.length > 0 && (
            <div className="product-listing-banner__content">
              <div className="container-full">
                <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-start" />
              </div>
            </div>
          )}
        </div>
      )}
      {children}
    </BannerContext.Provider>
  );
}

export function PageBreadcrumbs({ children, className, product = false }) {
  const banner = useContext(BannerContext);
  const items = Array.isArray(banner?.breadcrumbs) ? banner.breadcrumbs : [];
  const content = items.length ? items.map((item, index) => {
    const href = typeof item.href === "string" && /^\/(?!\/)/.test(item.href) && !/[\s\\]/.test(item.href) && [...item.href].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127) ? item.href : "";
    const label = typeof item.label === "string" ? item.label : "";
    const link = href && index < items.length - 1;

    if (product) {
      return (
        <Fragment key={`${index}-${label}`}>
          {index > 0 && <span className="text text-caption-1" aria-hidden="true">&gt;</span>}
          {link ? <Link href={href} className="text text-caption-1 text-decoration-none">{label}</Link> : <span className="text text-caption-1">{label}</span>}
        </Fragment>
      );
    }
    return (
      <Fragment key={`${index}-${label}`}>
        {index > 0 && <li aria-hidden="true"><i className="icon-arrRight" /></li>}
        <li>{link ? <Link className="link" href={href}>{label}</Link> : label}</li>
      </Fragment>
    );
  }) : children;

  if (product) return <div className={className}>{content}</div>;
  return <ul className={className}>{content}</ul>;
}

export function BannerArtwork({ desktop, tablet, mobile }) {
  const banner = useContext(BannerContext);
  const desktopImage = banner?.desktop || desktop;
  const tabletImage = banner ? banner.tablet || desktopImage : tablet || desktopImage;
  const mobileImage = banner ? banner.mobile || tabletImage : mobile || tabletImage;
  if (!desktopImage) return null;

  return (
    <picture className="product-listing-banner__artwork">
      <source media="(min-width: 1200px)" srcSet={desktopImage} />
      <source media="(min-width: 768px)" srcSet={tabletImage} />
      <img src={mobileImage} alt="" />
    </picture>
  );
}

export function BannerBackground({ children }) {
  const banner = useContext(BannerContext);
  const style = banner ? {
    "--banner-desktop": `url("${banner.desktop}")`,
    "--banner-tablet": `url("${banner.tablet || banner.desktop}")`,
    "--banner-mobile": `url("${banner.mobile || banner.tablet || banner.desktop}")`,
  } : { backgroundImage: "url(/images/section/page-title.jpg)" };

  return <div className={`page-title${banner ? " sd-page-banner-background" : ""}`} style={style}>{children}</div>;
}
