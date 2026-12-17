import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  title,
  href,
  hrefLabel = "Ver todo",
  children,
}: {
  title: string;
  href?: string;
  hrefLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="text-3xl font-bold text-foreground md:text-4xl">{title}</h2>
      <div className="flex items-center gap-4">
        {children}
        {href ? (
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            {hrefLabel} <ArrowRight className="size-4" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
