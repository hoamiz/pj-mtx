import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/metadata";

export function organizationId(): string | undefined {
  const url = absoluteUrl("/");
  return url ? `${url}/#organization` : undefined;
}

export function areaServedLd() {
  return [
    { "@type": "City" as const, name: "Biên Hòa" },
    { "@type": "AdministrativeArea" as const, name: "Đồng Nai" },
  ];
}

export function organizationLd() {
  const id = organizationId();
  const url = absoluteUrl("/");

  return {
    "@type": "Organization" as const,
    ...(id ? { "@id": id } : {}),
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.role,
    ...(url ? { url } : {}),
    ...(siteConfig.phone.trim() ? { telephone: siteConfig.phone } : {}),
    areaServed: areaServedLd(),
  };
}

export function websiteGraphLd() {
  const url = absoluteUrl("/");
  const orgId = organizationId();

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationLd(),
      {
        "@type": "WebSite",
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        description: siteConfig.role,
        ...(url ? { url } : {}),
        ...(orgId ? { publisher: { "@id": orgId } } : {}),
      },
    ],
  };
}

export function serviceLd({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    ...(url ? { url } : {}),
    areaServed: areaServedLd(),
    provider: organizationLd(),
  };
}
