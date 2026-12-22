import type { Metadata } from "next";
import { site } from "./site";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/products" or "/". */
  path: string;
  /** Use the title verbatim instead of applying the root "%s | Tvaram" template. */
  absoluteTitle?: boolean;
  /** Optional override for the social title. */
  socialTitle?: string;
};

const siteName = "Tvaram";

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Tvaram — Technology that connects the dots.",
};

export function createMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  socialTitle,
}: PageMetadataInput): Metadata {
  const social = socialTitle ?? (absoluteTitle ? title : `${title} · Tvaram`);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName,
      title: social,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images: [socialImage.url],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: "Tvaram",
  url: "https://tvaram.com/",
  foundingDate: site.founded,
  email: site.email,
  description:
    "Tvaram Private Limited is a Bengaluru-based enterprise technology company with a portfolio spanning email infrastructure, voice AI, data intelligence and financial technology.",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  sameAs: ["https://tvaram.com/", site.mapsUrl],
};
