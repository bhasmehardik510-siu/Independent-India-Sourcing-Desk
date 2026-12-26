export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

const headingStyles: Record<"h1" | "h2" | "h3", string> = {
  h1: "text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] leading-[1.12]",
  h2: "text-2xl font-semibold tracking-tight text-navy sm:text-3xl leading-[1.2]",
  h3: "text-xl font-semibold tracking-tight text-navy sm:text-2xl leading-[1.25]",
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className,
}: SectionHeaderProps) {
  const Heading = as;
  const centered = align === "center";

  return (
    <div
      className={[
        centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal ${
            centered ? "justify-center" : ""
          }`}
        >
          {!centered && (
            <span className="h-px w-5 bg-teal" aria-hidden="true" />
          )}
          <span>{eyebrow}</span>
        </p>
      )}
      <Heading className={`font-heading ${headingStyles[as]}`}>{title}</Heading>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-slate ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
