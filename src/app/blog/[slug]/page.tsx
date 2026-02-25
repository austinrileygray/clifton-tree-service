import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BUSINESS, SERVICES } from "@/lib/constants";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { CTACard } from "@/components/CTACard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.metaDescription,
    alternates: {
      canonical: `${BUSINESS.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `${BUSINESS.url}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishDate,
      authors: [post.author],
      images: [
        {
          url: post.featuredImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function extractHeadings(content: string): { id: string; text: string }[] {
  const headingRegex = /<h2[^>]*id="([^"]*)"[^>]*>(.*?)<\/h2>/g;
  const headings: { id: string; text: string }[] = [];
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    headings.push({ id: match[1], text: match[2].replace(/<[^>]*>/g, "") });
  }
  return headings;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const relatedServices = SERVICES.filter((service) =>
    post.relatedServices.includes(service.slug)
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${BUSINESS.url}${post.featuredImage}`,
    datePublished: post.publishDate,
    dateModified: post.publishDate,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: BUSINESS.owners.colby.role,
      worksFor: {
        "@type": "Organization",
        name: BUSINESS.name,
      },
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: BUSINESS.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BUSINESS.url}/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <FAQSchema items={post.faqs} />

      {/* Article Header */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <Breadcrumbs
            items={[
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />

          <div className="mb-4">
            <span className="bg-secondary text-dark rounded-[5px] py-1 px-3 text-sm font-semibold">
              {post.category}
            </span>
          </div>

          <h1 className="mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-dark/60 mb-8">
            <time dateTime={post.publishDate}>
              {formatDate(post.publishDate)}
            </time>
            <span>&#8226;</span>
            <span>By {post.author}</span>
          </div>

          {/* Featured Image */}
          <div className="relative h-[400px] max-md:h-[250px] rounded-medium overflow-hidden mb-12">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1080px"
              priority
            />
          </div>

          {/* Content Layout */}
          <div className="flex gap-12 max-lg:flex-col">
            {/* Sidebar - Table of Contents */}
            <aside className="w-[280px] max-lg:w-full flex-shrink-0 max-lg:order-first">
              {headings.length > 0 && (
                <div className="bg-white rounded-medium p-6 sticky top-24">
                  <h4 className="text-[1.125em] mb-4">Table of Contents</h4>
                  <nav>
                    <ul className="space-y-2">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="text-dark/70 hover:text-primary-light text-sm leading-snug block py-1 font-normal"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <div
                className="prose prose-lg max-w-none [&_h2]:text-[2em] [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-[1.5em] [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:text-dark/80 [&_p]:leading-relaxed [&_ul]:my-4 [&_ul]:pl-6 [&_li]:text-dark/80 [&_li]:mb-2 [&_strong]:text-dark [&_em]:text-dark/70"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Author Bio */}
      <section className="px-8 max-md:px-4 pb-12">
        <div className="max-w-narrow mx-auto">
          <div className="bg-white rounded-medium p-8 flex gap-6 items-center max-md:flex-col max-md:text-center">
            <div className="w-[100px] h-[100px] rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <span className="text-white text-3xl font-semibold">CM</span>
            </div>
            <div>
              <h4 className="text-[1.25em] mb-1">
                {BUSINESS.owners.colby.name}
              </h4>
              <p className="text-primary-light font-semibold text-sm mb-2">
                {BUSINESS.owners.colby.role}
              </p>
              <p className="text-dark/70 text-sm mb-0">
                Colby McArthur is the owner and lead arborist at Clifton Tree
                Service. With ISA certification and years of experience in
                Central Washington, Colby brings expert knowledge of local tree
                species, forest health, and wildfire mitigation to every
                project. He is passionate about helping Chelan County property
                owners maintain safe, healthy, and beautiful trees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tags */}
      <section className="px-8 max-md:px-4 pb-12">
        <div className="max-w-narrow mx-auto">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white text-dark/70 rounded-[5px] py-1 px-3 text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {post.faqs.length > 0 && (
        <FAQAccordion items={post.faqs} title="Frequently Asked Questions" />
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-20 px-8 max-md:px-4 bg-primary text-white">
          <div className="max-w-container mx-auto">
            <h2 className="text-white text-center mb-8">Related Services</h2>
            <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/tree-services/${service.slug}`}
                  className="flex items-center gap-4 bg-white/10 rounded-medium p-6 hover:bg-white/20 transition-colors font-normal"
                >
                  <span className="text-secondary text-xl flex-shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <h4 className="text-white text-[1.125em] mb-1">
                      {service.name}
                    </h4>
                    <p className="text-white/70 text-sm mb-0">
                      {service.shortDesc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTACard />
    </>
  );
}
