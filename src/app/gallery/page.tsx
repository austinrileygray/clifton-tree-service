import type { Metadata } from "next";
import Image from "next/image";
import { InternalHero } from "@/components/InternalHero";
import { CTACard } from "@/components/CTACard";

export const metadata: Metadata = {
  title: "Tree Service Gallery | Our Work in Leavenworth, WA | Clifton Tree Service",
  description:
    "Check out photos of our crew climbing, pruning, removing, chipping, and cleaning up after our customer's trees.",
  alternates: {
    canonical: "/gallery",
  },
};

const GALLERY_IMAGES = [
  { n: 1, alt: "Tree service crew climbing in Leavenworth WA" },
  { n: 2, alt: "Professional tree removal Leavenworth WA" },
  { n: 3, alt: "Arborist pruning trees in Leavenworth WA" },
  { n: 4, alt: "Tree trimming service Leavenworth WA" },
  { n: 5, alt: "Tree care professionals working in Leavenworth WA" },
  { n: 6, alt: "Clifton Tree Service crew rigging in Leavenworth WA" },
  { n: 7, alt: "Tree removal with crane near Leavenworth WA" },
  { n: 8, alt: "Certified arborist tree service Leavenworth WA" },
  { n: 9, alt: "Tree pruning and trimming near Leavenworth WA" },
  { n: 10, alt: "Emergency tree service Leavenworth WA" },
  { n: 11, alt: "Stump grinding service Leavenworth WA" },
  { n: 13, alt: "Tree climbing crew in Leavenworth WA" },
  { n: 14, alt: "Professional tree care Leavenworth WA" },
  { n: 15, alt: "Tree removal project near Leavenworth WA" },
  { n: 16, alt: "Arborist services Leavenworth WA" },
  { n: 17, alt: "Tree pruning professionals Leavenworth WA" },
  { n: 18, alt: "Tree service team working in Leavenworth WA" },
  { n: 19, alt: "Wildfire mitigation tree service Leavenworth WA" },
  { n: 20, alt: "Tree trimming crew near Leavenworth WA" },
  { n: 21, alt: "Professional tree service Leavenworth WA crew" },
  { n: 22, alt: "Tree removal and cleanup Leavenworth WA" },
  { n: 23, alt: "Arborist climbing for tree service Leavenworth WA" },
  { n: 24, alt: "Tree pruning project in Leavenworth WA" },
  { n: 25, alt: "Wildfire mitigation tree work Leavenworth WA" },
  { n: 26, alt: "Tree service chipping crew Leavenworth WA" },
  { n: 27, alt: "Tree care and removal Leavenworth WA" },
  { n: 28, alt: "Professional arborist services near Leavenworth WA" },
  { n: 29, alt: "Tree service project Leavenworth WA" },
  { n: 30, alt: "Certified tree service crew Leavenworth WA" },
  { n: 31, alt: "Tree removal and hauling Leavenworth WA" },
  { n: 32, alt: "Tree climbing and pruning Leavenworth WA" },
  { n: 33, alt: "Tree trimming and removal Leavenworth WA" },
  { n: 34, alt: "Tree service safety crew Leavenworth WA" },
  { n: 35, alt: "Tree care professionals near Leavenworth WA" },
  { n: 36, alt: "Tree pruning and care Leavenworth WA" },
  { n: 37, alt: "Tree removal service team Leavenworth WA" },
  { n: 38, alt: "Professional tree climbing Leavenworth WA" },
  { n: 39, alt: "Tree service worksite Leavenworth WA" },
  { n: 40, alt: "Arborist tree care Leavenworth WA" },
  { n: 41, alt: "Tree service equipment Leavenworth WA" },
  { n: 42, alt: "Tree removal and site cleanup Leavenworth WA" },
  { n: 43, alt: "Clifton Tree Service project Leavenworth WA" },
  { n: 44, alt: "Tree trimming professionals Leavenworth WA" },
  { n: 45, alt: "Tree service crew at work Leavenworth WA" },
  { n: 46, alt: "Professional tree service project Leavenworth WA" },
];

// Split images into 3 columns for masonry layout
function getMasonryColumns() {
  const columns: typeof GALLERY_IMAGES[] = [[], [], []];
  GALLERY_IMAGES.forEach((img, i) => {
    columns[i % 3].push(img);
  });
  return columns;
}

export default function GalleryPage() {
  const columns = getMasonryColumns();

  return (
    <>
      <InternalHero
        eyebrow="Gallery"
        title="See Our Work"
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="pb-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="flex gap-4 max-md:flex-col">
            {columns.map((column, colIndex) => (
              <div key={colIndex} className="flex-1 flex flex-col gap-4">
                {column.map((img) => (
                  <div key={img.n} className="overflow-hidden rounded-medium">
                    <Image
                      src={`/images/clifton-tree-service-gallery-${img.n}_1.avif`}
                      alt={img.alt}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTACard />
    </>
  );
}
