import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { BLOG_POSTS, getAllCategories } from "@/lib/blog-data";
import { InternalHero } from "@/components/InternalHero";
import { CTACard } from "@/components/CTACard";

export const metadata: Metadata = {
  title: "Tree Care Blog | Expert Tips from Clifton Tree Service",
  description:
    "Expert tree care tips, guides, and advice from Clifton Tree Service in Leavenworth, WA. Learn about tree health, wildfire mitigation, cost guides, and more.",
  alternates: {
    canonical: `${BUSINESS.url}/blog`,
  },
};

function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const categories = getAllCategories();
  const sortedPosts = [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  return (
    <>
      <InternalHero
        eyebrow="Blog"
        title="Tree Care Blog"
        description="Expert tips, guides, and advice from our ISA Certified Arborist and the Clifton Tree Service team. Learn about tree health, wildfire mitigation, cost guides, and more."
        breadcrumbs={[{ label: "Blog" }]}
      />

      {/* Category Tags */}
      <section className="px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="bg-primary text-white rounded-[5px] py-2 px-4 text-sm font-semibold">
              All Posts
            </span>
            {categories.map((category) => (
              <span
                key={category}
                className="bg-white text-dark rounded-[5px] py-2 px-4 text-sm font-semibold hover:bg-primary hover:text-white transition-colors cursor-default"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8">
            {sortedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block bg-white rounded-medium overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group font-normal"
              >
                <div className="relative h-[240px]">
                  <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-secondary text-dark rounded-[5px] py-1 px-3 text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-dark/60 mb-3">
                    <time dateTime={post.publishDate}>
                      {formatDate(post.publishDate)}
                    </time>
                    <span>&#8226;</span>
                    <span>{post.author}</span>
                  </div>
                  <h3 className="text-[1.5em] mb-3 group-hover:text-primary-light transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-dark/70">{post.excerpt}</p>
                  <span className="text-primary-light font-semibold mt-2 inline-block group-hover:underline">
                    Read More &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTACard />
    </>
  );
}
