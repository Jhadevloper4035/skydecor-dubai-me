import { BannerBackground, PageBreadcrumbs } from "@/components/banners/PageBanners";
import EventsList from "@/components/events/EventsList";
import Link from "next/link";

export const metadata = {
  title: "Events | skydecor Dubai",
  description:
    "Explore skydecor Dubai events, exhibitions, product showcases, and design community updates.",
};

export default function EventsPage() {
  return (
    <>
      <BannerBackground>
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">Events</h3>
              <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href="/">
                    Home
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>Events</li>
              </PageBreadcrumbs>
            </div>
          </div>
        </div>
      </BannerBackground>
      <EventsList />
    </>
  );
}
