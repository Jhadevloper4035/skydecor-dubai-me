import { notFound } from "next/navigation";

import DesignIdeaPage from "@/components/otherPages/DesignIdeaPage";
import { getDesignIdea } from "@/lib/designIdeasApi";

export async function generateMetadata({ params }) {
  const { designIdea: slug } = await params;
  const idea = await getDesignIdea(slug);

  if (!idea) {
    return {};
  }

  return {
    title: idea.metaTitle || `${idea.title} | skydecor Dubai`,
    description: idea.metaDescription || idea.intro,
    keywords: idea.seo?.metaKeywords,
    alternates: idea.seo?.canonicalUrl ? { canonical: idea.seo.canonicalUrl } : undefined,
    robots: idea.seo?.robots,
    openGraph: {
      title: idea.seo?.ogTitle || idea.metaTitle || idea.title,
      description: idea.seo?.ogDescription || idea.metaDescription || idea.intro,
      ...(idea.seo?.ogImage ? { images: [idea.seo.ogImage] } : {}),
    },
    twitter: {
      title: idea.seo?.twitterTitle || idea.metaTitle || idea.title,
      description: idea.seo?.twitterDescription || idea.metaDescription || idea.intro,
      ...(idea.seo?.twitterImage ? { images: [idea.seo.twitterImage] } : {}),
    },
  };
}

export default async function DesignIdeaRoute({ params }) {
  const { designIdea: slug } = await params;
  const idea = await getDesignIdea(slug);

  if (!idea) {
    notFound();
  }

  return <>
    {idea.seo?.structuredData?.map((schema, index) => (
      <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    ))}
    <DesignIdeaPage idea={idea} />
  </>;
}
