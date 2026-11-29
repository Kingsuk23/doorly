import Footer from '@/components/layouts/footer';
import Navbar from '@/components/layouts/navbar/navbar';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
