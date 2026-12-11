import { BannerBackground, PageBreadcrumbs } from "@/components/banners/PageBanners";
import CareersPage from "@/components/careers/CareersPage";
import { getJobs } from "@/lib/careersApi";
import Link from "next/link";

export const metadata = {
  title: "Careers | skydecor Dubai",
  description:
    "Explore open roles at skydecor Dubai and apply for sales, design advisory, and operations jobs.",
};

export default async function CareerPage() {
  const jobs = await getJobs();

  return (
    <>
      <BannerBackground>
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">Careers</h3>
              <PageBreadcrumbs className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href="/">
                    Home
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>Careers</li>
              </PageBreadcrumbs>
            </div>
          </div>
        </div>
      </BannerBackground>
      <CareersPage jobs={jobs} />
    </>
  );
}
