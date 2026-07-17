import heroImage from "../../public/hero/10221122-removebg-preview.png"

const HexagonIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m8 1.75 5.41 3.125v6.25L8 14.25l-5.41-3.125v-6.25L8 1.75Z" />
  </svg>
);

const InfoIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 7v3.25M8 4.9v.1" />
  </svg>
);

const LayersIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 2 2.25 5 8 8l5.75-3L8 2Z" />
    <path d="m2.25 8 5.75 3 5.75-3M2.25 11l5.75 3 5.75-3" />
  </svg>
);

const TrendingUpIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m2 11 4-4 2.5 2.5L14 4M10 4h4v4" />
  </svg>
);

const vpnLinks = [
  {
    label: "Best of VPN in 2026",
    href: "#best-vpns-2026",
    Icon: LayersIcon,
  },
  {
    label: "Best free VPNs",
    href: "#best-free-vpns",
    Icon: HexagonIcon,
  },
  {
    label: "Best VPNs free trials",
    href: "#best-vpn-free-trials",
    Icon: InfoIcon,
  },
  {
    label: "Fastest VPNs",
    href: "#fastest-vpns",
    Icon: TrendingUpIcon,
  },
];

export const VpnHeroSection = () => {
  return (
    <section
      className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch px-14 py-0"
      aria-labelledby="vpn-hero-title"
    >
      <header className="relative flex w-full flex-[0_0_auto] items-center gap-2.5 self-stretch p-5">
        <div className="relative inline-flex flex-[0_0_auto] items-center justify-center gap-2.5">
          <p className="relative -mt-px w-fit whitespace-nowrap font-['Sansation-Bold',Helvetica] text-[32px] font-bold leading-6 tracking-[0] text-transparent">
            <span className="text-[#2f2f2f]">Top10</span>
            <span className="text-[#a260ff]">VPNs</span>
          </p>
        </div>
      </header>
      <div className="relative flex max-w-[1440px] w-fit flex-col items-center justify-center gap-2.5">
        <div className="relative inline-flex flex-[0_0_auto] flex-col items-center justify-center">
          <h1
            id="vpn-hero-title"
            className="relative w-fit whitespace-nowrap text-center font-heading-heading1 text-[length:var(--heading-heading1-font-size)] font-[number:var(--heading-heading1-font-weight)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-transparent [font-style:var(--heading-heading1-font-style)]"
          >
            <span className="font-heading-heading1 text-[length:var(--heading-heading1-font-size)] font-[number:var(--heading-heading1-font-weight)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-black [font-style:var(--heading-heading1-font-style)]">
              Give you the best advice about{" "}
            </span>
            <span className="font-heading-heading1 text-[length:var(--heading-heading1-font-size)] font-[number:var(--heading-heading1-font-weight)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-[#8b38ff] [font-style:var(--heading-heading1-font-style)]">
              VPN
            </span>
          </h1>
          <p className="relative self-stretch text-center font-lg-lg-regular text-[length:var(--lg-lg-regular-font-size)] font-[number:var(--lg-lg-regular-font-weight)] leading-[var(--lg-lg-regular-line-height)] tracking-[var(--lg-lg-regular-letter-spacing)] text-black [font-style:var(--lg-lg-regular-font-style)]">
            Fast enough to forget it&apos;s there. Strong enough to trust it
            always is
          </p>
        </div>
        <div className="relative flex w-full items-center justify-center">
          <div className="text-center">
            <img
              className="self-stretch w-fullrelative object-cover"
              alt=""
              src={heroImage.src}
              width={890}
              height={636}
            />
          </div>
        </div>
        <nav
          className="relative flex w-full flex-[0_0_auto] items-end justify-center gap-2.5 self-stretch px-[260px] py-[18px]"
          aria-label="VPN guides"
        >
          <div className="relative ml-[-75.00px] mr-[-75.00px] inline-flex flex-[0_0_auto] items-center justify-center gap-[25px]">
            {vpnLinks.map(({ label, href, Icon }) => (
              <a
                key={href}
                href={href}
                className="relative inline-flex h-12 flex-[0_0_auto] items-center justify-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b38ff]"
              >
                <span className="relative inline-flex flex-[0_0_auto] items-center gap-2.5 rounded-[32px] border border-solid border-[#2f2f2f] bg-white px-5 py-2.5">
                  <Icon className="!relative !h-4 !w-4" />
                  <span className="relative mt-[-1.00px] w-fit whitespace-nowrap font-md-md-bold text-[length:var(--md-md-bold-font-size)] font-[number:var(--md-md-bold-font-weight)] leading-[var(--md-md-bold-line-height)] tracking-[var(--md-md-bold-letter-spacing)] text-[#3e3e3e] [font-style:var(--md-md-bold-font-style)]">
                    {label}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
};
