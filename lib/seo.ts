import type { Metadata } from "next";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = `${title} | KIVO Technologies`;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "KIVO Technologies — Building Tomorrow, Today.",
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: "KIVO Technologies",
      images: [image],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
  };
}
