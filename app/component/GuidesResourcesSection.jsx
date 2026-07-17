"use client";

import Button from "./ui/button";
import image1 from "../../public/guides/guide1.png"
import image2 from "../../public/guides/guide2.png"
import image3 from "../../public/guides/guide3.png"
import image4 from "../../public/guides/guide4.png"
const guideCards = [
  {
    image: image1,
    title: "VPN Features & Troubleshoots",
  },
  {
    image:image2,
    title: "Privacy & Anonymity",
  },
  {
    image: image3,
    title: " Security & Networking",
  },
  {
    image: image4,
    title: "Change location",
  },
];

export const GuidesResourcesSection = () => {
  const handleSeeAllGuides = () => {
    document.getElementById("guides-resources")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
 
  return (
    <section
      id="guides-resources"
      aria-labelledby="guides-resources-title"
      className="flex w-full flex-col items-center justify-center gap-16 self-stretch px-6 py-16 sm:px-16 sm:py-24 lg:flex-row lg:gap-[64px]"
    >
      <div className="flex max-w-[1440px] flex-1 items-center justify-center gap-[24px]">
        <div className="relative flex w-full flex-col items-start justify-center gap-8 p-8">
          <header className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch">
            <h2
              id="guides-resources-title"
              className="relative mt-[-1.00px] self-stretch font-heading-heading1 font-[number:var(--heading-heading1-font-weight)] text-[length:var(--heading-heading1-font-size)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-[#8b38ff] [font-style:var(--heading-heading1-font-style)]"
            >
              Guides &amp; Resources
            </h2>
            <h3 className="relative self-stretch font-heading-heading3 font-[number:var(--heading-heading3-font-weight)] text-[length:var(--heading-heading3-font-size)] leading-[var(--heading-heading3-line-height)] tracking-[var(--heading-heading3-letter-spacing)] text-[#3e3e3e] [font-style:var(--heading-heading3-font-style)]">
              Learn about VPNs
            </h3>
            <div className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch px-0 pb-0 pt-6">
              <p className="relative mt-[-1.00px] flex items-end self-stretch font-lg-lg-regular font-[number:var(--lg-lg-regular-font-weight)] text-[length:var(--lg-lg-regular-font-size)] leading-[var(--lg-lg-regular-line-height)] tracking-[var(--lg-lg-regular-letter-spacing)] text-black [font-style:var(--lg-lg-regular-font-style)]">
                Not sure where to start? Our experts have put together a set of
                simple, informative guides to help improve your online privacy,
                security, and freedom.
              </p>
            </div>
          </header>
          <div className="relative inline-flex h-12 items-center justify-center gap-2.5">
            <Button
              href="#our-mission"
              onClick={handleSeeAllGuides}
              className="relative inline-flex flex-[0_0_auto] items-center justify-center gap-2.5 rounded-[32px] bg-[#8b38ff] px-5 py-2.5 no-underline"
              aria-label="Discover our mission"
            >
              <span className="relative mt-[-1px] w-fit whitespace-nowrap font-md-md-bold text-[length:var(--md-md-bold-font-size)] font-[number:var(--md-md-bold-font-weight)] leading-[var(--md-md-bold-line-height)] tracking-[var(--md-md-bold-letter-spacing)] text-white [font-style:var(--md-md-bold-font-style)]">
                See All Guides
              </span>
            </Button>
          </div>
        </div>
 
        <div className=" w-fit flex flex-wrap gap-[24px] items-center justify-center">
          {guideCards.map((guide) => (
            <article
              key={guide.slug}
              className="flex h-[286px] w-[237px] flex-col items-center justify-center rounded-2xl border-[3px] border-solid border-[#8b38ff] bg-white shadow-[0px_12px_0px_#8b38ff]"
            >
              <div className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-end gap-2 self-stretch rounded-lg p-4">
                <img
                  className="relative h-[172px] w-full self-stretch object-cover"
                  alt={guide.title}
                  src={guide.image.src}
                />
                <h4 className="relative w-36 text-center font-lg-lg-bold font-[number:var(--lg-lg-bold-font-weight)] text-[length:var(--lg-lg-bold-font-size)] leading-[var(--lg-lg-bold-line-height)] tracking-[var(--lg-lg-bold-letter-spacing)] text-[#3e3e3e] [font-style:var(--lg-lg-bold-font-style)]">
                  {guide.title}
                </h4>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default GuidesResourcesSection;
 