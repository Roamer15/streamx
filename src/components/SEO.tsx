import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "video.movie" | "video.tv_show";
  /** Override the canonical URL. Defaults to the current page URL. */
  canonical?: string;
  /** Tell search engines not to index this page (e.g. "not found" pages). */
  noindex?: boolean;
}

export default function SEO({
  title,
  description,
  image,
  type = "website",
  canonical,
  noindex,
}: SEOProps) {
  const url = typeof window !== "undefined" ? window.location.href : undefined;
  const fallbackImage = "https://chwiix.omnyte.tech/chwiix.png";
  const siteName = "ChwiiX";
  // Canonical should point to the current page, not the homepage.
  const canonicalUrl = canonical || url || "https://chwiix.omnyte.tech";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || fallbackImage} />
      <meta property="og:image:alt" content={`${title} - ${siteName}`} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || fallbackImage} />
      <meta name="twitter:image:alt" content={`${title} - ${siteName}`} />
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}
