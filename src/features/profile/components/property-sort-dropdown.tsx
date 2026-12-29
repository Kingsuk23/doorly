import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  PROPERTY_SORT_OPTIONS,
  PropertySortValue,
} from "../constants/property-sort-option";
import { ChevronDown } from "lucide-react";

interface PropertySortDropdownPropers {
  sort: string;
  onClick: (value: PropertySortValue) => void;
}

const PropertySortDropdown = ({
  onClick,
  sort,
}: PropertySortDropdownPropers) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer text-sm w-fit">
        {PROPERTY_SORT_OPTIONS.find((o) => o.value === sort)?.label ??
          "Sort by"}
        <ChevronDown size={16} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          {PROPERTY_SORT_OPTIONS.map((item) => (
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

export default PropertySortDropdown;
