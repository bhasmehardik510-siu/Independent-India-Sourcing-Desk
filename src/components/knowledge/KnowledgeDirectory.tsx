"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import type { KnowledgeArticle } from "@/data/knowledge-centre";

export interface KnowledgeDirectoryProps {
  articles: KnowledgeArticle[];
  categories: string[];
}

const ALL_CATEGORIES = "All Guides";

export function KnowledgeDirectory({
  articles,
  categories,
}: KnowledgeDirectoryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>(ALL_CATEGORIES);

  const visibleArticles =
    selectedCategory === ALL_CATEGORIES
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter guides by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === ALL_CATEGORIES}
            onClick={() => setSelectedCategory(ALL_CATEGORIES)}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
              selectedCategory === ALL_CATEGORIES
                ? "border-navy bg-navy text-warm-white"
                : "border-border-strong bg-surface text-navy hover:bg-warm-white"
            }`}
          >
            <span>{ALL_CATEGORIES}</span>
            <span
              className={`font-mono text-[10px] ${
                selectedCategory === ALL_CATEGORIES
                  ? "text-teal-200"
                  : "text-muted-slate"
              }`}
            >
              {articles.length}
            </span>
          </button>

          {categories.map((category) => {
            const count = articles.filter(
              (article) => article.category === category
            ).length;
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-navy bg-navy text-warm-white"
                    : "border-border-strong bg-surface text-navy hover:bg-warm-white"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-teal-200" : "text-muted-slate"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-slate"
        >
          Showing {visibleArticles.length} of {articles.length} guides
        </p>
      </div>

      {/* Article Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleArticles.map((article) => (
          <article
            key={article.slug}
            className="flex h-full flex-col rounded-sm border border-border-strong bg-surface p-5 transition-colors hover:border-navy sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-teal-hover">
                {article.category}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted-slate">
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
            </div>

            <h2 className="mt-3 font-heading text-lg font-semibold leading-snug text-navy">
              <Link
                href={`/knowledge-centre/${article.slug}`}
                className="transition-colors hover:text-teal-hover hover:underline underline-offset-4"
              >
                {article.title}
              </Link>
            </h2>

            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">
              {article.summary}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                <BookOpen className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>{article.sources.length} cited sources</span>
              </span>
              <Link
                href={`/knowledge-centre/${article.slug}`}
                className="inline-flex items-center gap-1 font-medium text-teal-hover transition-colors hover:text-navy"
              >
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
