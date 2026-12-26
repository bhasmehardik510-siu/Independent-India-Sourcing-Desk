"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Compass, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function BrandLockup() {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-navy text-warm-white"
        aria-hidden="true"
      >
        <Compass className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-heading text-[13px] font-semibold leading-tight tracking-tight text-navy sm:text-sm xl:whitespace-nowrap">
          {siteConfig.brandName}
        </span>
        <span className="font-mono text-[10px] uppercase leading-tight tracking-[0.1em] text-muted-slate">
          Nagpur, India
        </span>
      </span>
    </span>
  );
}

export function SiteHeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="min-w-0 rounded-sm focus-visible:outline-teal">
          <BrandLockup />
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-sm bg-teal px-3.5 py-2 text-[13px] font-medium text-white whitespace-nowrap transition-colors hover:bg-teal-hover"
        >
          Submit Sourcing Brief
        </Link>
      </div>
    </header>
  );
}

export function SiteHeader() {
  const pathname = usePathname() ?? "";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const resourcesWrapperRef = useRef<HTMLDivElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const primaryLinks = siteConfig.navLinks.filter(
    (link) => link.group === "primary" && link.href !== "/contact"
  );
  const resourceLinks = siteConfig.navLinks.filter(
    (link) => link.group === "resources"
  );
  const ctaLink = siteConfig.navLinks.find((link) => link.href === "/contact");
  const isResourceActive = resourceLinks.some((link) =>
    isRouteActive(pathname, link.href)
  );

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        resourcesOpen &&
        resourcesWrapperRef.current &&
        !resourcesWrapperRef.current.contains(event.target as Node)
      ) {
        setResourcesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }
      if (resourcesOpen) {
        setResourcesOpen(false);
        resourcesTriggerRef.current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [resourcesOpen, mobileOpen]);

  function handleResourcesBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (
      resourcesOpen &&
      !event.currentTarget.contains(event.relatedTarget as Node | null)
    ) {
      setResourcesOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-warm-white focus:outline-2 focus:outline-offset-2 focus:outline-teal"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={() => {
            setMobileOpen(false);
            setResourcesOpen(false);
          }}
          className="min-w-0 shrink-0 rounded-sm py-1"
        >
          <BrandLockup />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:flex 2xl:gap-5"
        >
          {primaryLinks.map((link) => {
            const active = isRouteActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setResourcesOpen(false)}
                className={`relative whitespace-nowrap py-2 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-teal"
                    : "font-medium text-slate hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div
            ref={resourcesWrapperRef}
            className="relative"
            onBlur={handleResourcesBlur}
          >
            <button
              ref={resourcesTriggerRef}
              type="button"
              aria-expanded={resourcesOpen}
              aria-haspopup="menu"
              aria-controls="desktop-resources-menu"
              onClick={() => setResourcesOpen((prev) => !prev)}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] transition-colors ${
                isResourceActive || resourcesOpen
                  ? "font-semibold text-navy"
                  : "font-medium text-slate hover:text-navy"
              } ${
                isResourceActive
                  ? "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-teal"
                  : ""
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-muted-slate transition-transform duration-150 ${
                  resourcesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {resourcesOpen && (
              <div
                id="desktop-resources-menu"
                role="menu"
                aria-label="Resources"
                className="absolute right-0 top-full mt-2 w-80 rounded-sm border border-border-strong bg-surface p-1.5 shadow-sm"
              >
                <div className="border-b border-border px-3 py-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-slate">
                    Evidence &amp; Reference
                  </span>
                </div>
                <div className="py-1">
                  {resourceLinks.map((link) => {
                    const active = isRouteActive(pathname, link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        role="menuitem"
                        aria-current={active ? "page" : undefined}
                        onClick={() => setResourcesOpen(false)}
                        className={`block rounded-sm px-3 py-2.5 transition-colors ${
                          active
                            ? "border-l-2 border-l-teal bg-warm-white text-navy"
                            : "text-slate hover:bg-warm-white hover:text-navy"
                        }`}
                      >
                        <span className="block text-sm font-medium text-navy">
                          {link.label}
                        </span>
                        {link.description && (
                          <span className="mt-0.5 block text-xs leading-snug text-muted-slate">
                            {link.description}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {ctaLink && (
            <Link
              href={ctaLink.href}
              aria-current={isRouteActive(pathname, ctaLink.href) ? "page" : undefined}
              onClick={() => setResourcesOpen(false)}
              className="ml-1 inline-flex min-h-10 shrink-0 items-center justify-center rounded-sm bg-teal px-3.5 py-2 text-[13px] font-medium whitespace-nowrap text-white transition-colors hover:bg-teal-hover"
            >
              {ctaLink.label}
            </Link>
          )}
        </nav>

        <button
          ref={mobileToggleRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-navy transition-colors hover:bg-warm-white xl:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-border bg-surface xl:hidden"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex min-h-11 items-center border-b border-border px-2 text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "border-l-2 border-l-teal bg-warm-white text-navy"
                  : "text-navy hover:bg-warm-white"
              }`}
            >
              Home
            </Link>

            <div className="mt-4">
              <p className="px-2 pb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-slate">
                Sourcing &amp; Operations
              </p>
              <div className="divide-y divide-border border-y border-border">
                {primaryLinks.map((link) => {
                  const active = isRouteActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-11 flex-col justify-center px-2 py-2.5 transition-colors ${
                        active
                          ? "border-l-2 border-l-teal bg-warm-white text-navy"
                          : "text-navy hover:bg-warm-white"
                      }`}
                    >
                      <span className="text-sm font-medium">{link.label}</span>
                      {link.description && (
                        <span className="text-xs text-muted-slate">
                          {link.description}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <p className="px-2 pb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-slate">
                Resources &amp; Desk
              </p>
              <div className="divide-y divide-border border-y border-border">
                {resourceLinks.map((link) => {
                  const active = isRouteActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-11 flex-col justify-center px-2 py-2.5 transition-colors ${
                        active
                          ? "border-l-2 border-l-teal bg-warm-white text-navy"
                          : "text-navy hover:bg-warm-white"
                      }`}
                    >
                      <span className="text-sm font-medium">{link.label}</span>
                      {link.description && (
                        <span className="text-xs text-muted-slate">
                          {link.description}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {ctaLink && (
              <div className="mt-5 pb-2">
                <Link
                  href={ctaLink.href}
                  aria-current={isRouteActive(pathname, ctaLink.href) ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 w-full items-center justify-center rounded-sm bg-teal px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
                >
                  {ctaLink.label}
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
