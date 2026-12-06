import Link from 'next/link';
import { LogOut, User2Icon } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { AUTH_VISIBLE_LINKS } from '../constants/nav-links';
import { authClient } from '@/lib/auth/auth-client';
import { Session } from '@/features/auth/types';
import MobileMenuLinksSkeleton from '../skeletons/mobile-menu-link-skeleton';
import { Button } from '@/components/ui/button';
import { useAuthModal } from '@/features/auth/stores/auth-modal-states';

interface MobileMenuLinksProps {
    isPending: boolean;
    onClose: () => void;
    session: Session | null;
}

const MobileMenuLinks = ({
    onClose,
    isPending,
    session,
}: MobileMenuLinksProps) => {
    const router = useRouter();

    const openAuthModal = useAuthModal((s) => s.open);
    const closeAuthModal = useAuthModal((s) => s.close);

    return isPending ? (
        <MobileMenuLinksSkeleton />
    ) : session ? (
        <div className="my-6 px-3 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4 w-full">
                {AUTH_VISIBLE_LINKS.map(({ label, href, icon: Icon }) => (
                    <Link
                        href={href}
                        key={label}
                        className="w-full bg-muted-foreground/10 rounded-md p-4 flex flex-col gap-2"
                        onClick={onClose}
                    >
                        <Icon />
                        {label}
                    </Link>
                ))}
                {session.user.role === 'agent' && (
                    <Link
                        href="/agent-profile"
                        className="w-full bg-muted-foreground/10 rounded-md p-4 flex flex-col gap-2"
                        onClick={onClose}
                    >
                        <User2Icon />
                        Agent profile
                    </Link>
                )}
                <button
                    className="w-full bg-muted-foreground/10 rounded-md p-4 flex flex-col items-start gap-2"
                    onClick={() => {
                        authClient.signOut({
                            fetchOptions: {
                                onSuccess: () => {
                                    closeAuthModal();
                                    onClose();
                                    router.replace('/');
                                    router.refresh();
                                },
                            },
                        });
                    }}
                >
                    <LogOut />
                    Sign out
                </button>
            </div>
            {session.user.role !== 'agent' && (
                <Button
                    render={<Link href="/join-as-agent" />}
                    className="w-full"
                    variant="outline"
                    nativeButton={false}
                >
                    Join as agent
                </Button>
            )}
        </div>
    ) : (
        <Button
            onClick={() => {
                openAuthModal();
            }}
            className="w-full px-3 my-6"
        >
            Join/Sign in
        </Button>
    );
};

export default MobileMenuLinks;
