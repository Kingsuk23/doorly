"use client";

import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { canalledTour } from "../actions/tour-actions";
import { useRouter } from "next/navigation";

interface TourCancelModalProps {
  id: string;
}

const TourCancelModal = ({ id }: TourCancelModalProps) => {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleCancel = () =>
    startTransition(async () => {
      try {
        const result = await canalledTour({
          id,
        });
        if (!result.success) {
          toast.error("Could not cancel the tour");
          return;
        }
        toast.success("Tour cancelled");
        router.refresh();
        setOpen(false);
      } catch {
        toast.error("Could not cancel the tour");
      }
    });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        Cancel tour
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancel this tour?</DialogTitle>
          <DialogDescription>
            The booking will be marked as cancelled. You can book a new tour
            later if your plans change.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Keep tour
          </DialogClose>
          <Button
            variant="destructive"
            disabled={isPending}
            onClick={handleCancel}
          >
            {isPending && <Loader className="animate-spin" />}
            Yes, cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TourCancelModal;
