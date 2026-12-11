import Link from "next/link";

const companyStory = [
  "Established in 2015, Skydecor is a premium HPL brand committed to innovation, quality, and design excellence. With a diverse range of HPL products, including PVC, Acrylic, and Decorative HPL, we bring together contemporary designs, exceptional finishes, and lasting quality to transform interior spaces.",
  "In 2024, Skydecor proudly expanded its international presence by establishing a warehouse in Dubai, UAE. This strategic expansion strengthens our commitment to serving customers across the UAE and the wider Middle East with better product availability, efficient deliveries, and premium HPL solutions.",
  "Combining Indian expertise with a growing presence in Dubai, Skydecor caters to architects, interior designers, furniture manufacturers, and industry professionals, delivering innovative surface solutions that inspire modern living.",
];

export default function AboutUs() {
  return (
    <section className="about-us-elite about-us-simple">
      <div className="container">
        <div className="row g-0">
          <div className="col-lg-6">
            <figure className="about-us-simple__image wow fadeInUp">
              <img
                src="/images/about-us-image-1.jpg"
                alt="Skydecor decorative interior surfaces"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <div className="col-lg-6">
            <div className="about-us-simple__content">
              <h2 className="about-us-simple__title">
                About Skydecor
              </h2>
              <div className="about-us-simple__story">
                {companyStory.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Link
                href="/about-us"
                className="btn-default about-us-simple__button"
              >
                Know More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
