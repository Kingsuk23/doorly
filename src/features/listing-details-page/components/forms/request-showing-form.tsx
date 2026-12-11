'use client';

import { useForm } from 'react-hook-form';
import dynamic from 'next/dynamic';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    requestShowingFormSchema,
    requestShowingFormInput,
} from '../../schemas/request-showing-zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth/auth-client';
import { useAuthModal } from '@/features/auth/stores/auth-modal-states';
import { useMutation } from '@tanstack/react-query';
import { bookTour } from '../../actions/tour-actions';
import toast from 'react-hot-toast';
import { Loader } from 'lucide-react';

const BookTourModal = dynamic(() => import('../modals/book-tour-modal'), {
    ssr: false,
});

interface RequestShowingFormPops {
    agentUserId: string;
    propertyId: string;
}

const RequestShowingForm = ({
    agentUserId,
    propertyId,
}: RequestShowingFormPops) => {
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [tourId, setTourId] = useState<string | null>(null);

    const { data: session } = authClient.useSession();
    const open = useAuthModal((s) => s.open);

    const {
        handleSubmit,
        register,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(requestShowingFormSchema),
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (input: requestShowingFormInput) =>
            bookTour({ ...input, propertyId, agentId: agentUserId }),

        onSuccess: (res) => {
            if (!res.success) {
                toast.error(res.error.message);
                return;
            }
            setTourId(res.data.id);
            setIsOpenModal(true);
            reset();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const onSubmit = (input: requestShowingFormInput) => {
        console.log(session);
        if (!session) {
            open();
            return;
        }

        mutate(input);
    };

    return (
        <>
            <form
                className="flex flex-col gap-y-4"
                onSubmit={handleSubmit(onSubmit)}
            >
                <h3 className="text-2xl font-semibold">Request Showing</h3>
                <div className="flex flex-col gap-y-4">
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="name" className="sr-only">
                            Full name
                        </label>
                        <Input
                            id="name"
                            placeholder="Full name"
                            {...register('name')}
                            aria-invalid={errors.name ? true : false}
                        />
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="phone" className="sr-only">
                            Phone number
                        </label>
                        <Input
                            id="phone"
                            placeholder="Phone number"
                            {...register('phone')}
                            aria-invalid={errors.phone ? true : false}
                        />
                    </div>
                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="note" className="sr-only">
                            Do you have any other note?
                        </label>
                        <Textarea
                            id="note"
                            className="h-36"
                            placeholder="Do you have any other note?"
                            {...register('note')}
                            aria-invalid={errors.note ? true : false}
                        />
                    </div>

                    <Button className="w-full h-10" type="submit">
                        {isPending && <Loader className="animate-spin" />}{' '}
                        Request Showing
                    </Button>
                </div>
            </form>
            {isOpenModal && tourId && (
                <BookTourModal
                    setTourId={setTourId}
                    agentUserId={agentUserId}
                    propertyId={propertyId}
                    tourId={tourId}
                    open={isOpenModal}
                    onOpenChange={setIsOpenModal}
                />
            )}
        </>
    );
};

export default RequestShowingForm;
