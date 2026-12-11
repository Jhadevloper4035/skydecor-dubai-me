import { BannerBackground, PageBreadcrumbs } from "@/components/banners/PageBanners";
import EventDetail from "@/components/events/EventDetail";
import { getEventFromApi } from "@/lib/contentApi";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const event =
    await getEventFromApi(resolvedParams?.slug);

  if (!event) {
    return {
      title: "Event Not Found | skydecor Dubai",
    };
  }

  return {
    title: event.metaTitle || `${event.title} | skydecor Dubai Events`,
    description: event.metaDescription || event.excerpt,
    keywords: event.seo?.metaKeywords,
    alternates: event.seo?.canonicalUrl ? { canonical: event.seo.canonicalUrl } : undefined,
    robots: event.seo?.robots,
    openGraph: {
      title: event.seo?.ogTitle || event.metaTitle || event.title,
      description: event.seo?.ogDescription || event.metaDescription || event.excerpt,
      ...(event.seo?.ogImage ? { images: [event.seo.ogImage] } : {}),
    },
    twitter: {
      title: event.seo?.twitterTitle || event.metaTitle || event.title,
      description: event.seo?.twitterDescription || event.metaDescription || event.excerpt,
      ...(event.seo?.twitterImage ? { images: [event.seo.twitterImage] } : {}),
    },
  };
}

export default async function EventDetailPage({ params }) {
  const resolvedParams = await params;
  const event =
    await getEventFromApi(resolvedParams?.slug);

  if (!event) notFound();

  return (
    <>
      {event.seo?.structuredData?.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      ))}
      <BannerBackground>
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">{event.title}</h3>
              <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href="/">
                    Home
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>
                  <Link className="link" href="/events">
                    Events
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>{event.title}</li>
              </PageBreadcrumbs>
            </div>
          </div>
        </div>
      </BannerBackground>
      <EventDetail event={event} />
    </>
  );
}
