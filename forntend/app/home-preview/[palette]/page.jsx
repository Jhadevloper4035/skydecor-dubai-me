import { notFound } from "next/navigation";
import Home from "@/app/page";

const palettes = ["blue", "green", "terracotta"];

export const metadata = {
  title: "Homepage Colour Preview | skydecor Dubai",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export function generateStaticParams() {
  return palettes.map((palette) => ({ palette }));
}

export default async function HomePreview({ params }) {
  const { palette } = await params;

  if (!palettes.includes(palette)) notFound();

  return <Home palette={palette} />;
}
