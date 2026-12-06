// features/auth/components/auth-modal-host.tsx
'use client';

import dynamic from 'next/dynamic';
import { useAuthModal } from '../stores/auth-modal-states';

const LazyAuthModal = dynamic(
    () => import('@/features/auth/components/auth-modal'),
    { ssr: false },
);

export default function AuthModalHost() {
    const isOpen = useAuthModal((s) => s.isOpen);
    return isOpen ? <LazyAuthModal /> : null;
}
