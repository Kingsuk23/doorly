'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Check, Copy } from 'lucide-react';
import { useUrl } from 'nextjs-current-url';
import { useEffect, useRef, useState } from 'react';
import {
    FacebookShareButton,
    FacebookIcon,
    XShareButton,
    XIcon,
    WhatsappIcon,
    WhatsappShareButton,
    TelegramIcon,
    TelegramShareButton,
} from 'react-share';

interface ShareModalProps {
    openShareModel: boolean;
    onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
}

const ShareModal = ({ openShareModel, onOpenChange }: ShareModalProps) => {
    const { href: currentUrl = '' } = useUrl() ?? {};
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(currentUrl);
            setCopied(true);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    const shareOptions = [
        {
            label: 'Facebook',
            node: (
                <FacebookShareButton
                    url={currentUrl}
                    aria-label="Share on Facebook"
                >
                    <FacebookIcon size={24} />
                </FacebookShareButton>
            ),
        },
        {
            label: 'X',
            node: (
                <XShareButton
                    url={currentUrl}
                    text="Read this next"
                    aria-label="Share on X"
                >
                    <XIcon size={24} />
                </XShareButton>
            ),
        },
        {
            label: 'WhatsApp',
            node: (
                <WhatsappShareButton
                    url={currentUrl}
                    aria-label="Share on WhatsApp"
                >
                    <WhatsappIcon size={24} />
                </WhatsappShareButton>
            ),
        },
        {
            label: 'Telegram',
            node: (
                <TelegramShareButton
                    url={currentUrl}
                    aria-label="Share on Telegram"
                >
                    <TelegramIcon size={24} />
                </TelegramShareButton>
            ),
        },
    ];

    return (
        <Dialog open={openShareModel} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Share with friends</DialogTitle>
                    <DialogDescription>
                        Share this listing on social media or copy the link.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-4 gap-2">
                    {shareOptions.map(({ label, node }) => (
                        <div
                            key={label}
                            className="flex flex-col items-center gap-2 rounded-lg p-2 transition-colors hover:bg-muted"
                        >
                            {node}
                            <span className="text-xs text-muted-foreground">
                                {label}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <hr className="flex-1 border-border" />
                    or copy link
                    <hr className="flex-1 border-border" />
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-border bg-muted p-1.5 pl-3">
                    <span
                        className="w-20 text-wrap flex-1 truncate text-sm text-muted-foreground line-clamp-1"
                        title={currentUrl}
                    >
                        {currentUrl}
                    </span>
                    <Button
                        type="button"
                        size="sm"
                        variant={copied ? 'secondary' : 'default'}
                        onClick={handleCopy}
                        aria-label={copied ? 'Link copied' : 'Copy link'}
                        className="shrink-0 gap-1.5"
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? 'Copied' : 'Copy'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ShareModal;
