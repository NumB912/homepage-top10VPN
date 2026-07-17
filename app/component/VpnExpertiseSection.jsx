"use client";

import { useState } from "react";
import Button from "./ui/button";
import WhoWeAre from "../../public/expertiseSection/image-removebg-preview.png"

const expertiseItems = [
  {
    id: "vpn-experts",
    title: "Genuine VPN Experts",
    subtitle:
      "Our reviewers have spent over a decade testing VPNs professionally, so every recommendation comes from hands-on experience, not marketing copy.",
    cta: "Meet the Experts",
    href: "#vpn-experts",
  },
  {
    id: "independent-testing",
    title: "Independent Testing",
    subtitle:
      "We run every VPN through the same rigorous speed, leak, and security tests in our own lab, funded entirely by our readers, never by VPN providers.",
    cta: "See Our Methodology",
    href: "#independent-testing",
  },
  {
    id: "original-research",
    title: "Original Research",
    subtitle:
      "We carry out independent investigative research into VPN, digital rights, and security issues. Our work has been covered by the BBC, The New York Times, The Guardian, and more.",
    cta: "Meet the Experts",
    href: "#our-mission",
  },
];

export const VpnExpertiseSection = () => {
  const [activeId, setActiveId] = useState("original-research");

  const toggleItem = (id) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section
      className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch px-14 py-20"
      aria-labelledby="who-we-are-heading"
    >
      <div className="relative -ml-14 -mr-14 flex w-360 max-w-360 flex-[0_0_auto] items-center justify-center gap-10 px-14 py-16">
        <div className="relative flex flex-1 grow flex-col items-start justify-center gap-8 self-stretch p-8">
          <div className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch">
            <h2
              id="who-we-are-heading"
              className="relative -mt-px self-stretch font-heading-heading1 text-(length:--heading-heading1-font-size) font-[number:var(--heading-heading1-font-weight)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-[#8b38ff] [font-style:var(--heading-heading1-font-style)]"
            >
              Who we are?
            </h2>
            <p className="relative self-stretch font-heading-heading3 text-[length:var(--heading-heading3-font-size)] font-[number:var(--heading-heading3-font-weight)] leading-[var(--heading-heading3-line-height)] tracking-[var(--heading-heading3-letter-spacing)] text-[#3e3e3e] [font-style:var(--heading-heading3-font-style)]">
              We Stand for Internet Privacy, Security &amp; Freedom
            </p>
            <div className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch px-0 pb-0 pt-6">
              <p className="relative mt-[-1px] flex items-end self-stretch font-lg-lg-regular text-[length:var(--lg-lg-regular-font-size)] font-[number:var(--lg-lg-regular-font-weight)] leading-[var(--lg-lg-regular-line-height)] tracking-[var(--lg-lg-regular-letter-spacing)] text-black [font-style:var(--lg-lg-regular-font-style)]">
                We built Top10VPN because the VPN industry is full of empty
                promises and confusing jargon. Every review we publish is
                independently tested — no sponsored rankings, no fake data. Just
                honest answers to help you choose the right VPN.
              </p>
            </div>
          </div>
          <div className="relative inline-flex h-12 items-center justify-center gap-2.5">
            <Button
              href="#our-mission"
              className="relative inline-flex flex-[0_0_auto] items-center justify-center gap-2.5 rounded-[32px] bg-[#8b38ff] px-5 py-2.5 no-underline "
              aria-label="Discover our mission"
            >
              <span className="relative mt-[-1px] w-fit whitespace-nowrap font-md-md-bold text-[length:var(--md-md-bold-font-size)] font-[number:var(--md-md-bold-font-weight)] leading-[var(--md-md-bold-line-height)] tracking-[var(--md-md-bold-letter-spacing)] text-white [font-style:var(--md-md-bold-font-style)]">
                Discover Our Mission
              </span>
            </Button>
          </div>
        </div>
        <div className="relative flex flex-1 grow items-center justify-center self-stretch rounded-3xl p-8 text-center">
          <div>
           
          <img
              className="self-stretch w-fullrelative object-cover"
              alt=""
              src={WhoWeAre.src}
              width={890}
              height={636}
            />

          </div>
        </div>
      </div>

      <div
        id="our-mission"
        className="relative flex w-full max-w-[1440px] flex-[0_0_auto] items-center justify-center gap-10 px-14 py-16"
      >
        <div className="relative flex flex-1 grow items-center justify-center rounded-3xl p-8 text-center">
          <div>
                    <img
              className="self-stretch w-fullrelative object-cover"
              alt=""
              src={WhoWeAre.src}
              width={890}
              height={636}
            />
          </div>
        </div>

        <div className="relative flex flex-1 grow flex-col items-start gap-[33px] p-8">
          <div className="relative flex w-full flex-[0_0_auto] flex-col items-start self-stretch">
            <h2 className="relative mt-[-1px] self-stretch font-heading-heading1 text-[length:var(--heading-heading1-font-size)] font-[number:var(--heading-heading1-font-weight)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-[#8b38ff] [font-style:var(--heading-heading1-font-style)]">
              VPN Testing and Expertise
            </h2>

            {expertiseItems.map((item) => {
              const isActive = item.id === activeId;
              return (
                <div
                  key={item.id}
                  className="relative flex w-full flex-[0_0_auto] flex-col items-start self-stretch px-0 pb-0 pt-4 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isActive}
                    aria-controls={`${item.id}-panel`}
                    className="group flex w-full items-center justify-between gap-4 bg-transparent px-0 py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b38ff]"
                  >
                    <h3
                      className={`relative mt-[-1px] font-heading-heading3 text-[length:var(--heading-heading3-font-size)] font-[number:var(--heading-heading3-font-weight)] leading-[var(--heading-heading3-line-height)] tracking-[var(--heading-heading3-letter-spacing)] transition-colors duration-200 [font-style:var(--heading-heading3-font-style)] ${isActive ? "text-[#3e3e3e]" : "text-[#d3d3d3] group-hover:text-[#8b38ff]"
                        }`}
                    >
                      {item.title}
                    </h3>
                  </button>

                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={item.id}
                    className="grid w-full transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{
                      gridTemplateRows: isActive ? "1fr" : "0fr",
                    }}
                  >
                    <div className={ "overflow-hidden"}>
                      <div
                        className={`transition-opacity duration-300 ${isActive ? "opacity-100 delay-100" : "opacity-0"
                          }`}
                      >
  
                        <div className="relative flex w-full flex-[0_0_auto] flex-col items-center justify-center self-stretch px-0 pb-0 pt-6">
                          <p className="relative mt-[-1px] flex items-end self-stretch font-lg-lg-regular text-[length:var(--lg-lg-regular-font-size)] font-[number:var(--lg-lg-regular-font-weight)] leading-[var(--lg-lg-regular-line-height)] tracking-[var(--lg-lg-regular-letter-spacing)] text-black [font-style:var(--lg-lg-regular-font-style)]">
                            {item.subtitle}
                          </p>
                        </div>

                       <div className="relative isolate flex w-full flex-[0_0_auto] items-center gap-2.5 self-stretch px-0 pb-6 pt-4">
                          <div className="relative inline-flex h-12 flex-[0_0_auto] items-center justify-center gap-2.5">
                            <Button
                              className="relative cursor-pointer inline-flex flex-[0_0_auto] items-center justify-center gap-2.5 bg-[#8b38ff] px-5 py-2.5 no-underline"
                              aria-label={item.cta}
                            >
                              <span className="relative mt-[-1px] w-fit whitespace-nowrap font-md-md-bold text-[length:var(--md-md-bold-font-size)] font-[number:var(--md-md-bold-font-weight)] leading-[var(--md-md-bold-line-height)] tracking-[var(--md-md-bold-letter-spacing)] text-white [font-style:var(--md-md-bold-font-style)]">
                                {item.cta}
                              </span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};