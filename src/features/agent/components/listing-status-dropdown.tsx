import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { ChevronDown } from "lucide-react";
import {
  LISTING_STATUS_OPTIONS,
  ListingStatusFilterType,
} from "../constants/listing-status-options";

interface ListingStatusDropdownPropers {
  status: string;
  onClick: (value: ListingStatusFilterType) => void;
}

const ListingStatusDropdown = ({
  onClick,
  status,
}: ListingStatusDropdownPropers) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer text-sm w-fit">
        {LISTING_STATUS_OPTIONS.find((o) => o.value === status)?.label ??
          "Sort by"}
        <ChevronDown size={16} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          {LISTING_STATUS_OPTIONS.map((item) => (
            <DropdownMenuItem
              key={item.label}
              onClick={() => onClick(item.value)}
            >
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ListingStatusDropdown;
