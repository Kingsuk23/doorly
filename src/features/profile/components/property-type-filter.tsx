import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import {
  PROPERTY_TYPES,
  PropertyTypes,
} from "@/features/listing-result-page/constants/proeprty-types";

interface PropertyTypeFilterProps {
  propertyType: PropertyTypes;
  onClick: (value: PropertyTypes) => void;
}

const PropertyTypeFilter = ({
  onClick,
  propertyType,
}: PropertyTypeFilterProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer text-sm w-fit">
        {PROPERTY_TYPES.find((o) => o.value === propertyType)?.label ??
          "All properties"}
        <ChevronDown size={16} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          {PROPERTY_TYPES.map((item) => (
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

export default PropertyTypeFilter;
