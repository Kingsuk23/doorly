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
import { removeFeatureListing } from '@/features/listings/actions/featured-listing-action';
import { Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type RemoveFeaturedListingModalProps = {
    listingId: string;
    id: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const RemoveFeaturedListingModal = ({
    listingId,
    open,
    onOpenChange,
    id,
}: RemoveFeaturedListingModalProps) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleRemove = async (e: React.MouseEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = await removeFeatureListing({ listingId, id });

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
                    <DialogTitle>Remove from featured?</DialogTitle>
                    <DialogDescription>
                        This listing will no longer appear at the top of search
                        results or on the homepage. You can feature it again
                        later.
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter>
                    <DialogClose
                        render={
                            <Button variant="secondary" disabled={isLoading} />
                        }
                    >
                        Close
                    </DialogClose>
                    <Button
                        variant="destructive"
                        disabled={isLoading}
                        onClick={handleRemove}
                    >
                        {isLoading && <Loader className="animate-spin" />}
                        Remove
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default RemoveFeaturedListingModal;
