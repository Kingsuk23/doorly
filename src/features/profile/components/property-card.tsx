import { Card } from "@/components/ui/card";
import { AgentData } from "../types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { capitalizeFirstLetter } from "@/lib/capitalize-first-latter";
import { cn } from "cn";
import { format } from "date-fns";
import PropertyActionCell from "./property-action-cell";

interface PropertyCardProps {
  id: string;
  property_type: string | null;
  status: "publish" | "draft" | "hidden";
  area_size: string | null;
  created_at: Date | null;
  stepId:
    | "location_c"
    | "layout_c"
    | "parking_systems_c"
    | "ownership_legal_c"
    | "description_c"
    | "review_publish_c"
    | null;
  agents: AgentData[];
}

const PropertyCard = ({
  agents,
  property_type,
  status,
  created_at,
  area_size,
  id,
  stepId,
}: PropertyCardProps) => {
  const shown = agents.slice(0, 3);
  const extra = agents.length - shown.length;
  return (
    <Card className="relative grid shrink-0 md:grid-cols-[repeat(5,minmax(0,1fr))_2rem] grid-cols-[repeat(3,minmax(0,1fr))_2rem] items-center gap-3 overflow-hidden p-0 ring-0 transition-colors hover:bg-muted/40">
      {agents.length === 0 ? (
        <span className="text-muted-foreground">Unassigned</span>
      ) : (
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {shown.map((a) => (
              <Avatar
                key={a.userId}
                className="size-8 border-2 border-background"
              >
                <AvatarImage src={a.image ?? undefined} />
                <AvatarFallback>{a.name[0]}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          {extra > 0 && (
            <span className="ml-2 text-xs text-muted-foreground">+{extra}</span>
          )}
          {agents.some((a) => a.status === "pending") && (
            <Badge
              variant="outline"
              className="ml-2 border-amber-500 text-amber-700"
            >
              Pending
            </Badge>
          )}
        </div>
      )}

      <p className="text-muted-foreground">
        {property_type ? capitalizeFirstLetter(property_type) : "-"}
      </p>

      <div
        className={cn(
          "rounded-full w-fit px-2 py-1",
          status === "draft" && "text-yellow-600 bg-yellow-200",
          status === "publish" && "text-green-600 bg-green-200",
          status === "hidden" && "text-red-600 bg-red-200",
        )}
      >
        {capitalizeFirstLetter(status)}
      </div>
      <p className="text-muted-foreground max-md:hidden">{area_size ?? "-"}</p>
      <p className="text-muted-foreground max-md:hidden">
        {created_at ? format(new Date(created_at), "MMM d, yyyy") : "-"}
      </p>

      <PropertyActionCell status={status} id={id} stepId={stepId} />
    </Card>
  );
};

export default PropertyCard;
