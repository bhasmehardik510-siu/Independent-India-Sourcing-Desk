import { ArrowLeftRight } from "lucide-react";

export interface DataTableWrapperProps {
  children: React.ReactNode;
  caption?: string;
  scrollHint?: string;
  className?: string;
}

export function DataTableWrapper({
  children,
  caption,
  scrollHint = "Swipe horizontally to view all columns",
  className,
}: DataTableWrapperProps) {
  return (
    <div className={["w-full max-w-full", className].filter(Boolean).join(" ")}>
      {(caption || scrollHint) && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          {caption ? (
            <p className="text-sm font-medium text-navy">{caption}</p>
          ) : (
            <span className="sm:hidden" />
          )}
          {scrollHint && (
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-slate sm:hidden">
              <ArrowLeftRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{scrollHint}</span>
            </p>
          )}
        </div>
      )}

      <div
        role="region"
        tabIndex={0}
        aria-label={caption ?? "Scrollable data table"}
        className="w-full overflow-x-auto rounded-sm border border-border bg-surface"
      >
        {children}
      </div>
    </div>
  );
}
