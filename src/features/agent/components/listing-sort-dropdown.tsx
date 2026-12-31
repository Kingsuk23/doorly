import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { ChevronDown } from "lucide-react";
import {
  LISTING_SORT_OPTIONS,
  ListingSortValue,
} from "../constants/listing-sort-options";

interface ListingTypeDropdownPropers {
  sort: string;
  onClick: (value: ListingSortValue) => void;
}

const ListingSortDropdown = ({ onClick, sort }: ListingTypeDropdownPropers) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer text-sm w-fit">
        {LISTING_SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Sort by"}
        <ChevronDown size={16} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          {LISTING_SORT_OPTIONS.map((item) => (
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

export default ListingSortDropdown;
