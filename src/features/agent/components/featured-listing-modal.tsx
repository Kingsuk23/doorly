import { DatePicker } from '@/components/shared/date-picker';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import {
    featuredListingInput,
    featuredListingSchema,
} from '../schema/agent-zod-schema';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';
import { createFeatureListing } from '@/features/listings/actions/featured-listing-action';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';

interface FeaturedListingModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    listingId: string;
}

const FeaturedListingModal = ({
    onOpenChange,
    open,
    listingId,
}: FeaturedListingModalProps) => {
    const router = useRouter();
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(featuredListingSchema),
        defaultValues: {
            end_date: '',
            start_date: '',
        },
    });

    const startDate = useWatch({ control, name: 'start_date' });

    const onSubmit = async (values: featuredListingInput) => {
        try {
            const data = await createFeatureListing({
                listingId,
                body: values,
            });

            if (!data.success) {
                toast.add({
                    type: 'error',
                    description: data.error.message,
                });
                return;
            }

            reset();
            router.refresh();
            onOpenChange(false);
        } catch {
            toast.add({
                type: 'error',
                description: 'Something went wrong. Please try again.',
            });
        }
    };
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Feature this listing</DialogTitle>
                    <DialogDescription>
                        Choose how long this listing should be featured. It will
                        appear at the top of search results and on the homepage
                        during this period.
                    </DialogDescription>
                </DialogHeader>

                <form
                    className="flex flex-col gap-6"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <Controller
                        name="start_date"
                        control={control}
                        render={({ field }) => (
                            <DatePicker
                                id="start_date"
                                value={field.value as Date | undefined}
                                onChange={field.onChange}
                                placeholder="Select start date"
                                invalid={!!errors.start_date}
                            />
                        )}
                    />

                    <Controller
                        name="end_date"
                        control={control}
                        render={({ field }) => (
                            <DatePicker
                                id="end_date"
                                value={field.value as Date | undefined}
                                onChange={field.onChange}
                                placeholder="Select end date"
                                disabled={(date) =>
                                    !!startDate &&
                                    date < new Date(startDate as Date)
                                }
                                invalid={!!errors.end_date}
                            />
                        )}
                    />

                    <Button
                        type="submit"
                        className="h-10"
                        disabled={isSubmitting}
                    >
                        {isSubmitting && <Loader className="animate-spin" />}
                        Feature Listing
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default FeaturedListingModal;
