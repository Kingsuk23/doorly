import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { PROPERTY_STATUS } from "../constants/property-status";
import { propertyStatusType } from "../types";

interface PropertyStatusDropdownProps {
  status: propertyStatusType;
  onClick: (value: propertyStatusType) => void;
}

const PropertyStatusDropdown = ({
  onClick,
  status,
}: PropertyStatusDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer w-fit text-sm">
        {PROPERTY_STATUS.find((o) => o.value === status)?.label ?? "All status"}
        <ChevronDown size={16} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          {PROPERTY_STATUS.map((item) => (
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

export default PropertyStatusDropdown;
