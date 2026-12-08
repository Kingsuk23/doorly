import Footer from '@/components/layouts/footer/components/footer';
import Navbar from '@/components/layouts/navbar/navbar';
import AuthModalHost from '@/features/auth/components/auth-modal-host';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            <AuthModalHost />
            {children}
            <Footer />
        </>
    );
}
