import Link from "next/link";

const aboutLinks = [
    { label: "About Us", href: "/about" },
    { label: "Our VPN Experts", href: "/experts" },
    { label: "Research Opportunities", href: "/research" },
    { label: "Our VPN Experts", href: "/experts" },
    { label: "Press", href: "/press" },
];

function FacebookIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
        </svg>
    );
}

function TwitterIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 5.9c-.7.3-1.5.6-2.3.7a4 4 0 0 0 1.8-2.2c-.8.5-1.6.8-2.6 1a4 4 0 0 0-6.9 3.6A11.4 11.4 0 0 1 3.7 4.6a4 4 0 0 0 1.3 5.4c-.6 0-1.3-.2-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.8 2.8A8 8 0 0 1 2 18.4a11.4 11.4 0 0 0 6.2 1.8c7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2-2.1Z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.25a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20h-3.37v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V20H9.5V8.5h3.24v1.57h.05c.45-.86 1.56-1.77 3.21-1.77 3.44 0 4.44 2.26 4.44 5.2V20Z" />
        </svg>
    );
}

const socialLinks = [
    { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon /> },
    { label: "Twitter", href: "https://twitter.com", icon: <TwitterIcon /> },
    { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon /> },
    { label: "LinkedIn", href: "https://linkedin.com", icon: <LinkedInIcon /> },
];

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-white px-6 pb-8 pt-[512px] sm:px-10 w-full ">
            <div className="flex justify-center">
                      <div className=" w-full max-w-[1440px] flex justify-between">
                <div className="max-w-[345px]">
                    <p className=" font-heading-heading2 font-[number:var(--heading-heading2-font-weight)] text-[length:var(--heading-heading2-font-size)] leading-[var(--heading-heading2-line-height)] tracking-[var(--heading-heading2-letter-spacing)]">
                        Top10<span className="text-purple-600">VPNs</span>
                    </p>
                    <p className="mt-3 max-w-[345px] w-full text-[#3e3e3e] font-[number:var(--font-lg-lg-regular-font-weight)] text-[20px] leading-[var(--font-lg-lg-regular-line-height)] tracking-[var(--font-lg-lg-regular-letter-spacing)]">
                        We&apos;ve been testing and reviewing VPN services since 2016. We also publish VPN research and advice to help protect your internet privacy and security.
                    </p>
                </div>
                <div className="flex gap-[48px]">
                    <div>
                        <p className="font-bold mt-3 max-w-[345px] w-full text-[#3e3e3e] font-[number:var(--font-lg-lg-regular-font-weight)] text-[20px] leading-[var(--font-lg-lg-regular-line-height)] tracking-[var(--font-lg-lg-regular-letter-spacing)]">Contact us</p>
                        <p
                            href="mailto:hello@top10vpn.com"
                            className="mt-3 w-full text-[#3e3e3e] font-[number:var(--font-md-md-regular-font-weight)] text-[20px] leading-[var(--font-md-md-regular-line-height)] tracking-[var(--font-md-md-regular-letter-spacing)]"
                        >
                            hello@top10vpn.com
                        </p>

                        <div className="mt-4 flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="text-neutral-700 transition-colors hover:text-purple-600"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="font-bold mt-3 max-w-[345px] w-full text-[#3e3e3e] font-[number:var(--font-lg-lg-regular-font-weight)] text-[20px] leading-[var(--font-lg-lg-regular-line-height)] tracking-[var(--font-lg-lg-regular-letter-spacing)]">About</p>
                        <ul className="mt-3 space-y-2">
                            {aboutLinks.map((link, i) => (
                                <li key={`${link.label}-${i}`}>
                                    <p
                                        className="mt-3 w-full text-[#3e3e3e] font-[number:var(--font-md-md-regular-font-weight)] text-[20px] leading-[var(--font-md-md-regular-line-height)] tracking-[var(--font-md-md-regular-letter-spacing)]"
                                    >
                                        {link.label}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            </div>

            <div className="mx-auto mt-12 max-w-5xl border-t border-neutral-200 pt-6">
                <p className="text-center text-xs text-neutral-400">
                    © {year} Top10VPNs. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;