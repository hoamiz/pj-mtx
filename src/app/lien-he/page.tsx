import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactCTAGroup } from "@/components/sections/contact-cta";
import { Container } from "@/components/ui/container";
import {
  contactHref,
  hasPhone,
  hasZalo,
  siteConfig,
} from "@/config/site";
import { contactContent as content } from "@/content/contact";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Liên hệ MTX – Thông cống, hút hầm cầu Biên Hòa",
  description: content.metaDescription,
  path: contactHref,
  absoluteTitle: "Liên hệ MTX – Thông cống, hút hầm cầu Biên Hòa",
});

export default function ContactPage() {
  const websiteUrl = absoluteUrl("/");

  return (
    <article className="bg-paper">
      <Container className="py-10 md:py-14">
        <Breadcrumbs
          items={[
            { href: "/", label: "Trang chủ" },
            { href: contactHref, label: "Liên hệ" },
          ]}
        />
        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          <div>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {content.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
              {content.intro}
            </p>
            <dl className="mt-8 max-w-3xl space-y-3 text-base leading-relaxed">
              <div>
                <dt className="text-sm font-semibold text-muted">
                  {content.labels.name}
                </dt>
                <dd className="text-ink">
                  {siteConfig.name} ({siteConfig.shortName})
                </dd>
              </div>
              {hasPhone ? (
                <div>
                  <dt className="text-sm font-semibold text-muted">
                    {content.labels.phone}
                  </dt>
                  <dd>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="font-semibold text-brand"
                    >
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {hasZalo ? (
                <div>
                  <dt className="text-sm font-semibold text-muted">
                    {content.labels.zalo}
                  </dt>
                  <dd>
                    <a
                      href={siteConfig.zaloUrl}
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0068FF]"
                    >
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {websiteUrl ? (
                <div>
                  <dt className="text-sm font-semibold text-muted">
                    {content.labels.website}
                  </dt>
                  <dd>
                    <a href={websiteUrl} className="font-semibold text-brand">
                      {websiteUrl.replace(/^https:\/\//, "")}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-sm font-semibold text-muted">
                  {content.labels.area}
                </dt>
                <dd className="text-ink">{siteConfig.serviceArea}</dd>
              </div>
            </dl>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
              {content.noStorefront}
            </p>
          </div>
          <div className="rounded-lg border border-brand/15 bg-surface p-6">
            <p className="font-semibold text-ink">{content.channelsLabel}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {content.area}
            </p>
            <ContactCTAGroup className="mt-6" placement="contact_page" />
          </div>
        </div>
      </Container>
    </article>
  );
}
