import { getEmail, getPhone, site, siteUrl, siteUrlConfigured } from "@/config/site";
import { images } from "@/content/images";
import { services } from "@/content/services";

export function legalServiceJsonLd() {
  const phone = getPhone();
  const email = getEmail();

  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.name,
    description: site.description,
    image: new URL(images.portrait.src, siteUrl).toString(),
    ...(siteUrlConfigured ? { url: siteUrl } : {}),
    ...(phone ? { telephone: phone.href.replace("tel:", "") } : {}),
    ...(email ? { email: email.display } : {}),
    availableLanguage: ["pl"],
    knowsAbout: services.map((service) => service.title),
    areaServed: {
      "@type": "Country",
      name: "Polska",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    inLanguage: "pl-PL",
    ...(siteUrlConfigured ? { url: siteUrl } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(siteUrlConfigured ? { item: new URL(item.path, siteUrl).toString() } : {}),
    })),
  };
}

export function articleJsonLd(article: {
  title: string;
  excerpt: string;
  date: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    inLanguage: "pl-PL",
    author: {
      "@type": "Person",
      name: site.lawyerName,
      jobTitle: site.role,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
    },
    ...(siteUrlConfigured
      ? {
          mainEntityOfPage: new URL(article.path, siteUrl).toString(),
        }
      : {}),
  };
}
