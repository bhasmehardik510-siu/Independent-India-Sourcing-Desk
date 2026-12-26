import { Scale } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface ProvisionalBannerProps {
  notice?: string;
  detail?: string;
  className?: string;
}

export function ProvisionalBanner({
  notice = siteConfig.provisionalLegalNotice,
  detail,
  className,
}: ProvisionalBannerProps) {
  return (
    <aside
      role="note"
      aria-label="Provisional legal review notice"
      className={[
        "rounded-sm border border-border-strong border-l-4 border-l-navy bg-warm-white px-4 py-3.5 sm:px-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-start gap-3">
        <Scale
          className="mt-0.5 h-4 w-4 shrink-0 text-navy"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
            Legal Review Notice
          </p>
          <p className="mt-1 text-sm font-medium leading-snug text-navy">
            {notice}
          </p>
          {detail && (
            <p className="mt-1 text-xs leading-relaxed text-muted-slate">
              {detail}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
