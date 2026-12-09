import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/toast';
import { deleteListingById } from '@/features/listings/actions/listing-agent-action';

import { Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface ExitPropertyModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    listingId: string;
    propertyId: string;
}

const ExitPropertyModal = ({
    listingId,
    onOpenChange,
    propertyId,
    open,
}: ExitPropertyModalProps) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = await deleteListingById({ id: listingId, propertyId });

            if (!data.success) {
                toast.add({
                    type: 'error',
                    description: data.error.message,
                });
                return;
            }

            toast.add({
                type: 'success',
                description: 'Listing removed from featured',
            });

            router.refresh();
            onOpenChange(false);
        } catch {
            toast.add({
                type: 'error',
                description: 'Something went wrong. Please try again.',
            });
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
                        You will lose access to this property and its listings.
                        To get access again, you&apos;ll need to be re-added as
                        an owner.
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
