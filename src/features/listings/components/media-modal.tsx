import { Dialog, DialogContent } from '@/components/ui/dialog';
import { mediaTableType } from '@/db/schemas/media-db-schema';
import { useFilter } from '@/features/search/hooks/use-filter';
import { useSlider } from '@/hooks/use-slider';
import { cn } from 'cn';
import Image from 'next/image';
import { useState } from 'react';

interface MediaModalProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    medias: mediaTableType[] | undefined;
}

const mediaType = [
    {
        label: 'Kitchen',
        value: 'kitchen',
    },
    {
        label: 'Bedroom',
        value: 'bedroom',
    },
    {
        label: 'Bathroom',
        value: 'bathroom',
    },
    {
        label: 'Exterior',
        value: 'exterior',
    },
    { label: 'Drone', value: 'drone' },
    { label: 'Floor plan', value: 'floor_plan' },
    { label: 'Virtual tour', value: 'virtual_tour' },
];

const MediaModal = ({ open, setOpen, medias }: MediaModalProps) => {
    const { filter, setFilter } = useFilter();

    const [currentStage, setCurrentStage] = useState<
        | 'kitchen'
        | 'bedroom'
        | 'bathroom'
        | 'exterior'
        | 'drone'
        | 'floor_plan'
        | 'virtual_tour'
    >('kitchen');

    const sectionMedia =
        medias?.filter((item) => item.roomType === currentStage) ?? [];
    const currentTabIndex = mediaType.findIndex(
        (item) => item.value === currentStage,
    );

    const mediaTypeSection = medias?.filter(
        (item) => item.mediaType === currentStage,
    );

    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="flex max-h-[90vh] w-[90vw] max-w-none flex-col gap-4 sm:max-w-none">
                <div
                    className="relative flex w-full items-center gap-x-2 overflow-x-auto no-scrollbar text-base max-md:mt-5 shrink-0"
                    ref={tabRef}
                >
                    {mediaType.map((type, index) => {
                        const isActive = currentStage === type.value;

                        return (
                            <button
                                key={type.label}
                                ref={(el) => {
                                    buttonRefs.current[index] = el;
                                }}
                                onClick={() =>
                                    setCurrentStage(
                                        type.value as
                                            | 'kitchen'
                                            | 'bedroom'
                                            | 'bathroom'
                                            | 'exterior'
                                            | 'drone'
                                            | 'floor_plan',
                                    )
                                }
                                className={cn(
                                    'relative z-20 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                    isActive
                                        ? 'text-primary-foreground!'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {type.label}
                            </button>
                        );
                    })}
                    <div
                        className={cn(
                            'pointer-events-none absolute top-0 bottom-0 left-0 z-0 rounded-full transition-all duration-300 ease-out bg-primary',
                            indicator.width === 0 && 'opacity-0',
                        )}
                        style={{
                            width: indicator.width,
                            transform: `translateX(${indicator.left}px)`,
                        }}
                    />
                </div>
                {!mediaTypeSection?.length && !sectionMedia?.length ? (
                    <div className="flex h-60 w-full items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
                        No photos available
                    </div>
                ) : (
                    <div className="flex h-full flex-col gap-2 overflow-y-auto">
                        {currentStage === 'drone' ||
                        currentStage === 'floor_plan' ||
                        currentStage === 'virtual_tour'
                            ? mediaTypeSection?.map((media) => (
                                  <div
                                      key={media.id}
                                      className="relative aspect-video w-full shrink-0 overflow-hidden rounded-md bg-muted"
                                  >
                                      {media.mediaType === 'video' ? (
                                          <video
                                              src={media.url}
                                              poster={media.thumbnailUrl}
                                              controls
                                              preload="metadata"
                                              playsInline
                                              className="object-cover"
                                          />
                                      ) : (
                                          <Image
                                              src={media.url}
                                              alt={media.title}
                                              fill
                                              sizes="90vw"
                                              className="object-cover"
                                          />
                                      )}
                                  </div>
                              ))
                            : sectionMedia.map((media) => (
                                  <div
                                      key={media.id}
                                      className="relative aspect-video w-full shrink-0 overflow-hidden rounded-md bg-muted"
                                  >
                                      {media.mediaType === 'video' ? (
                                          <video
                                              src={media.url}
                                              poster={media.thumbnailUrl}
                                              controls
                                              preload="metadata"
                                              playsInline
                                              className="object-cover"
                                          />
                                      ) : (
                                          <Image
                                              src={media.url}
                                              alt={media.title}
                                              fill
                                              sizes="90vw"
                                              className="object-cover"
                                          />
                                      )}
                                  </div>
                              ))}
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default MediaModal;
