import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { ChevronDown } from "lucide-react";
import { LISTING_TYPE, ListingTypeValueType } from "../constants/listing-types";

interface ListingTypeDropdownPropers {
  listing_type: string;
  onClick: (value: ListingTypeValueType) => void;
}

const ListingTypeDropdown = ({
  onClick,
  listing_type,
}: ListingTypeDropdownPropers) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer text-sm w-fit">
        {LISTING_TYPE.find((o) => o.value === listing_type)?.label ??
          "All type"}
        <ChevronDown size={16} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          {LISTING_TYPE.map((item) => (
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

export default ListingTypeDropdown;
