import { FacebookIcon } from '@/components/icons/social/facebook';
import { InstagramIcon } from '@/components/icons/social/instagram';
import { LinkedinIcon } from '@/components/icons/social/linkedin';
import { XIcon } from '@/components/icons/social/x';

export const LINK_GROUPS = [
    {
        title: 'Explore',
        links: [
            { label: 'Buy a home', href: '/search/us?type=sale' },
            { label: 'Rent a home', href: '/search/us?type=rent' },
            { label: 'Featured properties', href: '/featured' },
            { label: 'Browse cities', href: '/cities' },
        ],
    },
    {
        title: 'Owners & Agents',
        links: [
            { label: 'List your property', href: '/agent-profile' },
            { label: 'Feature a listing', href: '/agent-profile' },
            { label: 'Find an agent', href: '/agents' },
            { label: 'Agent sign in', href: '/sign-in' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About us', href: '/about' },
            { label: 'Contact', href: '/contact' },
            { label: 'Help center', href: '/help' },
            { label: 'Careers', href: '/careers' },
        ],
    },
];

export const SOCIALS = [
    { label: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
    { label: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
    { label: 'X', href: 'https://x.com', icon: XIcon },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
];
