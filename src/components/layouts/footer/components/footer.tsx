import Link from 'next/link';

import { Separator } from '@/components/ui/separator';
import Logo from '@/components/icons/brand/logo';
import { LINK_GROUPS, SOCIALS } from '../constants/footer-links';

const Footer = () => {
    return (
        <footer className="mt-12 ">
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-4 md:px-9">
                <div className="grid gap-12 md:grid-cols-[1.5fr_3fr]">
                    <div className="space-y-5">
                        <Link href="/" className="text-2xl font-semibold">
                            <Logo height={42} />
                        </Link>
                        <p className="max-w-xs leading-relaxed text-muted-foreground">
                            Find, compare, and secure your next home with
                            trusted agents and real property details.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                            {SOCIALS.map(({ label, href, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <Icon className="size-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                        {LINK_GROUPS.map((group) => (
                            <div key={group.title} className="space-y-4">
                                <h3 className="text-sm font-medium">
                                    {group.title}
                                </h3>
                                <ul className="space-y-3">
                                    {group.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <Separator className="my-4" />
                <div className="flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
                    <p>© 2026 Doorly. All rights reserved.</p>

                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-foreground">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-foreground">
                            Terms of Service
                        </Link>
                        <Link href="/cookies" className="hover:text-foreground">
                            Cookies
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
