import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getArticleBySlug,
  knowledgeArticles,
} from "@/data/knowledge-centre";

interface KnowledgeArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return knowledgeArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: KnowledgeArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Guide Not Found",
      description: "The requested procurement reference guide could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${article.title} — Knowledge Centre`,
    description: article.summary,
  };
}

export default async function KnowledgeArticlePage({
  params,
}: KnowledgeArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = knowledgeArticles
    .filter(
      (candidate) =>
        candidate.category === article.category &&
        candidate.slug !== article.slug
    )
    .slice(0, 2);

  return (
    <>
      {/* Breadcrumb & Article Header */}
      <section className="border-b border-border bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-slate"
          >
            <Link
              href="/"
              className="transition-colors hover:text-teal-hover hover:underline underline-offset-4"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link
              href="/knowledge-centre"
              className="transition-colors hover:text-teal-hover hover:underline underline-offset-4"
            >
              Knowledge Centre
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="text-navy" aria-current="page">
              {article.title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-sm border border-teal/40 bg-teal/5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-teal-hover">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-slate">
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-semibold leading-[1.15] tracking-tight text-navy sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
            {article.summary}
          </p>
        </div>
      </section>

      {/* Main Editorial Article Body */}
      <article className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            {article.sections.map((section) => (
              <section key={section.heading} aria-label={section.heading}>
                <h2 className="font-heading text-xl font-semibold leading-snug text-navy sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4 text-[15px] leading-relaxed text-slate">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 rounded-sm border border-border bg-warm-white px-5 py-4 text-sm leading-relaxed text-slate">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-teal"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Explicit Disclaimer */}
            <aside
              role="note"
              aria-label="Article informational disclaimer"
              className="rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] p-5"
            >
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#92400E]">
                <AlertTriangle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>Disclaimer</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-navy sm:text-[13px]">
                {article.disclaimer}
              </p>
            </aside>

            {/* Back link */}
            <div className="border-t border-border pt-6">
              <Link
                href="/knowledge-centre"
                className="inline-flex items-center gap-2 text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Back to all {knowledgeArticles.length} guides</span>
              </Link>
            </div>
          </div>

          {/* Sidebar: Takeaways & Sources */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-border-strong bg-warm-white p-5">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-navy sm:text-[13px]">
                {article.keyTakeaways.map((takeaway) => (
                  <li key={takeaway} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-border-strong bg-surface p-5">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                Official &amp; Standards Sources
              </h2>
              <ul className="mt-4 space-y-3">
                {article.sources.map((source) => (
                  <li
                    key={source.url + source.label}
                    className="border-b border-border pb-3 last:border-b-0 last:pb-0"
                  >
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-1.5 text-xs font-medium leading-snug text-navy transition-colors hover:text-teal-hover sm:text-[13px]"
                    >
                      <span className="group-hover:underline underline-offset-4">
                        {source.label}
                      </span>
                      <ExternalLink
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-slate group-hover:text-teal-hover"
                        aria-hidden="true"
                      />
                    </a>
                    <p className="mt-1 font-mono text-[10px] text-muted-slate">
                      {source.publisher}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      {/* Related Guides */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="Related guides"
          className="border-b border-border bg-warm-white py-12 sm:py-14"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
              More in {article.category}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/knowledge-centre/${related.slug}`}
                  className="group rounded-sm border border-border-strong bg-surface p-5 transition-colors hover:border-navy"
                >
                  <p className="font-mono text-[10px] text-muted-slate">
                    {related.readTime}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-semibold text-navy group-hover:text-teal-hover">
                    {related.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate">
                    {related.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section
        aria-label="Submit a sourcing brief"
        className="bg-navy py-14 text-warm-white sm:py-16"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Apply This to Your Requirement
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white">
              Need structured Indian supplier discovery or comparison?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {siteConfig.responseCommitment}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
          >
            <span>Submit a Sourcing Brief</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
