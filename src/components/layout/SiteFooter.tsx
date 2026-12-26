import Link from "next/link";
import { Clock, Compass, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-navy text-warm-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-600 bg-slate-900 text-warm-white"
                aria-hidden="true"
              >
                <Compass className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold leading-tight text-warm-white">
                  {siteConfig.brandName}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                  Buyer-Side Representation
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.agencyRoleBoundary}
            </p>

            <div className="mt-5 space-y-2.5 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span>{siteConfig.location}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span>{siteConfig.responseCommitment}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {siteConfig.footerLinks.map((group) => (
              <div key={group.title}>
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
                  {group.title}
                </h2>
                <ul className="mt-3.5 space-y-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-0.5 text-sm leading-snug text-slate-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>{siteConfig.registrationNotice}</p>
            <p>{siteConfig.legalName}</p>
          </div>
          <p className="max-w-md md:text-right">{siteConfig.provisionalLegalNotice}</p>
        </div>
      </div>
    </footer>
  );
}
