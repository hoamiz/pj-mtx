import { Container } from "@/components/ui/container";
import { ContentImage } from "@/components/ui/content-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/content/media";

export function CompletedWorks() {
  return (
    <section className="bg-surface">
      <Container className="py-12 md:py-16">
        <SectionHeading title="Công trình đã thực hiện" decorated />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {media.works.map((item) => (
            <li key={item.src}>
              <ContentImage
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                cover
                className="aspect-[4/3]"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
