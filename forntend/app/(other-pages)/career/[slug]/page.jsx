import { BannerBackground, PageBreadcrumbs } from "@/components/banners/PageBanners";
import CareerDetail from "@/components/careers/CareerDetail";
import { getJobBySlug } from "@/lib/careersApi";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const job = await getJobBySlug(resolvedParams?.slug);

  if (!job) {
    return {
      title: "Job Not Found | skydecor Dubai",
    };
  }

  return {
    title: `${job.title} | skydecor Careers`,
    description: job.summary,
  };
}

export default async function CareerDetailPage({ params }) {
  const resolvedParams = await params;
  const job = await getJobBySlug(resolvedParams?.slug);

  if (!job) notFound();

  return (
    <>
      <BannerBackground>
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">{job.title}</h3>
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
                  <Link className="link" href="/career">
                    Careers
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>{job.title}</li>
              </PageBreadcrumbs>
            </div>
          </div>
        </div>
      </BannerBackground>
      <CareerDetail job={job} />
    </>
  );
}
