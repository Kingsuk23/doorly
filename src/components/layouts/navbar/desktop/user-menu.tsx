'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { authClient } from '@/lib/auth/auth-client';
import { getInitials } from '@/lib/get-initials';
import { AUTH_VISIBLE_LINKS } from '../constants/nav-links';
import UserMenuSkeleton from '../skeletons/user-menu-skeleton';
import { useAuthModal } from '@/features/auth/stores/auth-modal-states';
import toast from 'react-hot-toast';

const UserMenu = () => {
    const router = useRouter();

    const [openDropdown, setOpenDropDown] = useState(false);

    const openAuthModal = useAuthModal((s) => s.open);
    const closeAuthModal = useAuthModal((s) => s.close);

    const { data: session, isPending, error } = authClient.useSession();

    useEffect(() => {
        if (error) {
            toast.error(error.message);
        }
    }, [error]);

    return isPending ? (
        <UserMenuSkeleton />
    ) : session ? (
        <div className="flex items-center gap-4">
            {session.user.role !== 'agent' && (
                <Button
                    nativeButton={false}
                    variant="outline"
                    render={<Link href="/join-as-agent" />}
                >
                    Join as agent
                </Button>
            )}
            <DropdownMenu open={openDropdown} onOpenChange={setOpenDropDown}>
                <DropdownMenuTrigger render={<Button variant="ghost" />}>
                    <span className="text-base">{session.user.name}</span>
                    <Avatar>
                        <AvatarImage
                            src={session.user.image ?? undefined}
                            alt={session.user.name}
                        />
                        <AvatarFallback>
                            {getInitials(session.user.name)}
                        </AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-fit">
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>
                            <span className="block text-sm font-medium">
                                {session.user.name}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                                {session.user.email}
                            </span>
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    {AUTH_VISIBLE_LINKS.map(({ label, href }) => (
                        <DropdownMenuItem
                            key={label}
                            render={<Link href={href} />}
                            className="cursor-pointer"
                            onClick={() => setOpenDropDown(false)}
                        >
                            {label}
                        </DropdownMenuItem>
                    ))}

                    {session.user.role === 'agent' && (
                        <DropdownMenuItem
                            render={<Link href="/agent-profile" />}
                            className="cursor-pointer"
                            onClick={() => setOpenDropDown(false)}
                        >
                            Agent profile
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={() =>
                            authClient.signOut({
                                fetchOptions: {
                                    onSuccess: () => {
                                        closeAuthModal();
                                        setOpenDropDown(false);
                                        router.replace('/');
                                        router.refresh();
                                    },
                                },
                            })
                        }
                    >
                        Sign out
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    ) : (
        <Button
            onClick={() => {
                openAuthModal();
            }}
        >
            Join/Sign in
        </Button>
    );
};

export default UserMenu;
