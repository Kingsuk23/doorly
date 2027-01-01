import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "react-hot-toast";

import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteListingById } from "../actions/agent-actions";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "inngest";

interface ExitPropertyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  listingId: string;
  propertyId: string;
  title: string;
}

const ExitPropertyModal = ({
  listingId,
  onOpenChange,
  propertyId,
  open,
  title,
}: ExitPropertyModalProps) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = await deleteListingById({
        id: listingId,
        propertyId,
        title,
      });

      if (!data.success) {
        toast.error(data.error.message);
        return;
      }

      toast.success("Listing removed from featured");
      router.refresh();
      queryClient.invalidateQueries({ queryKey: ["get_listing_by_user_id"] });
      onOpenChange(false);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Exit from this property?</DialogTitle>
          <DialogDescription>
            You will lose access to this property and its listings. To get
            access again, you&apos;ll need to be re-added as an owner.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            render={<Button variant="secondary" />}
            disabled={isLoading}
          >
            Close
          </DialogClose>
          <Button
            variant="destructive"
            disabled={isLoading}
            onClick={handleDelete}
          >
            {isLoading && <Loader className="animate-spin" />}
            Exit Property
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExitPropertyModal;
