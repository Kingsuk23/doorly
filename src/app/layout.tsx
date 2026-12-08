import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { Toaster } from 'react-hot-toast';

import '../styles/globals.css';
import { Toaster as SonnerToast } from '@/components/ui/toast';
import ReactQueryProvider from '@/providers/react-query-provider';
import { RealtimeProvider } from '@/providers/realtime-provider';

const geistSans = localFont({
    src: [
        {
            path: '../../public/fonts/Geist-ExtraBold.woff2',
            weight: '800',
            style: 'normal',
        },
        {
            path: '../../public/fonts/Geist-Bold.woff2',
            weight: '700',
            style: 'normal',
        },
        {
            path: '../../public/fonts/Geist-SemiBold.woff2',
            weight: '600',
            style: 'normal',
        },
        {
            path: '../../public/fonts/Geist-Medium.woff2',
            weight: '500',
            style: 'normal',
        },
        {
            path: '../../public/fonts/Geist-Regular.woff2',
            weight: '400',
            style: 'normal',
        },
    ],
    variable: '--font-geist-sans',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000',
    title: {
        default: 'Doorly | Find Your Next Home',
        template: '%s | Doorly',
    },
    description:
        'Search homes for sale and rent, save your favorite listings, and book tours with local agents.',
    twitter: {
        card: 'summary_large_image',
        images: ['/meta/opengraph-image.png'],
    },
    icons: {
        icon: [
            {
                url: '/meta/favicon.ico',
                sizes: '48x48',
            },
            { url: '/meta/icon.png', type: 'image/png', sizes: '96x96' },
        ],
        apple: [{ url: '/meta/apple-icon.png', sizes: '180x180' }],
    },
    openGraph: {
        type: 'website',
        siteName: 'Doorly',
        title: 'Doorly | Find Your Next Home',
        description:
            'Search homes for sale and rent, and book tours with local agents.',
        images: [
            {
                url: '/meta/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'YourApp - Find your next home',
            },
        ],
    },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en" className={`${geistSans.variable} antialiased`}>
            <body className="min-h-screen overflow-x-hidden text-base">
                <ReactQueryProvider>
                    <RealtimeProvider>
                        <NuqsAdapter>{children}</NuqsAdapter>
                    </RealtimeProvider>
                </ReactQueryProvider>
                <Toaster />
                <SonnerToast />
            </body>
        </html>
    );
}
