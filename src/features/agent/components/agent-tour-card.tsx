import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { format, isAfter, parse, subDays } from "date-fns";
import Link from "next/link";
import TourCancelModal from "./tour-cancel-modal";

interface TourCardProps {
  type: "virtual" | "in-person" | null;
  start_time: string | null;
  end_time: string | null;
  virtual_link?: string | null;
  isCancelled?: boolean | null;
  date: string | null;
  id: string;
  createAt: Date;
}

const AgentTourCard = ({
  date,
  end_time,
  start_time,
  type,
  isCancelled,
  id,
  virtual_link,
  createAt,
}: TourCardProps) => {
  const isNew = createAt
    ? isAfter(new Date(createAt), subDays(new Date(), 7))
    : false;

  return (
    <Card className="flex w-full min-w-0 shrink-0 flex-row items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/40">
      <div className="shrink-0 rounded-md bg-muted p-2">
        <Calendar className="size-5 text-muted-foreground" aria-hidden />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="truncate font-semibold text-foreground">
            {type === "virtual" ? "Virtual tour" : "On-site tour"}
          </h3>
          <div className="flex items-center gap-1">
            {isNew && (
              <span className="rounded-full bg-green-900/10 px-2 py-0.5 text-xs font-medium text-green-700">
                New
              </span>
            )}
            {isCancelled && (
              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                Cancelled
              </span>
            )}
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          {date && format(new Date(date), "EEE, MMM d")}
          {start_time &&
            ` · ${format(parse(start_time, "HH:mm:ss", new Date()), "h:mm a")}`}
          {end_time &&
            ` – ${format(parse(end_time, "HH:mm:ss", new Date()), "h:mm a")}`}
        </p>
        {!isCancelled && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            {virtual_link && (
              <Link
                href={virtual_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-primary underline underline-offset-4"
              >
                Join virtual tour
              </Link>
            )}
            <div className="ml-auto">{id && <TourCancelModal id={id} />}</div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default AgentTourCard;
