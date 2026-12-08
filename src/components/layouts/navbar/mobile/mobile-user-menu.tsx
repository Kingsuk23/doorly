import { authClient } from '@/lib/auth/auth-client';
import MobileMenuHeader from './mobile-menu-header';
import MobileMenuLinks from './mobile-menu-links';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

interface MobileUserMenuProps {
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MobileUserMenu = ({ setOpen }: MobileUserMenuProps) => {
    const { data: session, isPending, error } = authClient.useSession();

    useEffect(() => {
        if (error) {
            toast.error(error.message);
        }
    }, [error]);

    return (
        <>
            <MobileMenuHeader
                isPending={isPending}
                session={session}
                onClose={() => setOpen(false)}
            />

            <MobileMenuLinks
                isPending={isPending}
                session={session}
                onClose={() => setOpen(false)}
            />
        </>
    );
};

export default MobileUserMenu;
