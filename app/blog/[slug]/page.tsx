import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/lib/blogData";
import AppointmentCTAButton from "@/components/common/AppointmentCTAButton";
import { ArrowLeft, Clock, Calendar, Tag } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} - CUBBE Clinical Insights`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <article className="pb-20">
      {/* Article Header */}
      <header className="pt-12 pb-10 px-gutter max-w-4xl mx-auto text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-outline mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary transition-colors">Blogs & Posts</Link>
          <span>/</span>
          <span className="text-on-surface font-semibold truncate max-w-[200px]">{post.title}</span>
        </div>

        {/* Category Pill */}
        <span className="px-3.5 py-1 bg-primary/10 text-primary rounded-full font-bold text-xs uppercase tracking-wider mb-4 inline-block">
          {post.category}
        </span>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl md:text-[42px] font-bold font-manrope text-primary leading-tight tracking-tight mb-6">
          {post.title}
        </h1>

        {/* Meta Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-outline pb-6 border-b border-surface-variant">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-[10px]">
              {post.author.avatar}
            </div>
            <span className="font-bold text-on-surface">{post.author.name}</span>
            <span className="text-[11px] opacity-75">({post.author.role})</span>
          </div>
          <span>•</span>
          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
        </div>
      </header>

      {/* Featured Hero Image */}
      <div className="max-w-4xl mx-auto px-gutter mb-12">
        <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-lg border border-outline-variant/30 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Content Container */}
      <div className="max-w-3xl mx-auto px-gutter">
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        <div className="mt-12 pt-6 border-t border-surface-variant flex flex-wrap items-center gap-2">
          <Tag className="w-4 h-4 text-outline mr-1" />
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold bg-surface-container-high text-on-surface px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Author Bio Card */}
        <div className="my-10 glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5 border border-outline-variant/30">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold font-manrope shrink-0">
            {post.author.avatar}
          </div>
          <div>
            <h3 className="font-bold text-base text-primary font-manrope mb-1">
              Written by {post.author.name}
            </h3>
            <p className="text-xs font-bold text-outline mb-2">{post.author.role}</p>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Clinical specialist at CUBBE Developmental Health, dedicated to advancing evidence-based psychological interventions and family support across Delhi-NCR.
            </p>
          </div>
        </div>

        {/* Clinical CTA Box */}
        <div className="my-10 bg-gradient-to-br from-primary to-primary-container text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-xl">
          <h3 className="text-2xl font-bold font-manrope text-white">
            Have questions about your child or mental well-being?
          </h3>
          <p className="text-sm text-on-primary-container max-w-lg mx-auto leading-relaxed">
            Our multidisciplinary clinical team in South Extension, New Delhi is available for comprehensive evaluations and personalized consultations.
          </p>
          <div className="pt-2">
            <AppointmentCTAButton
              text="Schedule a Consultation with Our Team"
              className="bg-white text-primary hover:bg-secondary-container font-bold text-sm px-8 py-3.5 rounded-full transition-all shadow-md inline-block"
            />
          </div>
        </div>

        {/* Back Link */}
        <div className="pt-6 flex justify-between items-center border-t border-surface-variant">
          <Link
            href="/blog"
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="mt-14 pt-10 border-t border-surface-variant">
            <h3 className="text-xl font-bold font-manrope text-primary mb-6">
              More Insights from CUBBE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="glass-card rounded-2xl p-5 block group hover:shadow-lg transition-all border border-outline-variant/30 bg-surface-container-lowest"
                >
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2.5 py-0.5 rounded-full mb-2 inline-block">
                    {related.category}
                  </span>
                  <h4 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2 mb-2 font-manrope">
                    {related.title}
                  </h4>
                  <p className="text-xs text-outline flex items-center gap-1">
                    <span>{related.date}</span> • <span>{related.readTime}</span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
