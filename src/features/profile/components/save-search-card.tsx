import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";

interface SavedSearchCardProps {
  url: string;
  createdAt: Date | string;
  title: string;
}

const SavedSearchCard = ({ url, createdAt, title }: SavedSearchCardProps) => {
  return (
    <Link
      href={url}
      className="flex shrink-0 items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted">
        <Search className="size-4 text-muted-foreground" aria-hidden />
      </div>

      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-sm font-medium wrap-break-word">
          {title}
        </p>
        <p className="text-xs text-muted-foreground">
          Saved{" "}
          {new Date(createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      <ChevronRight
        className="size-4 shrink-0 text-muted-foreground"
        aria-hidden
      />
    </Link>
  );
};

export default SavedSearchCard;
