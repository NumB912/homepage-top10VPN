"use client"
import imageExpressVpn from "../../public/Compare/express.png"
import imageNordVpn from "../../public/Compare/NordVPN.png"
import imageSurfshark from "../../public/Compare/suftShark.svg"
import imagePia from "../../public/Compare/PIA.png"
import imageIpVanish from "../../public/Compare/IPVAN.png"
import { useState } from "react";
import Button from "./ui/button";

const providers = [
  {
    name: "ExpressVPN",
    image: imageExpressVpn,
    imageClassName: "relative self-stretch w-full aspect-[3.14] object-cover",
    wrapperClassName:
      "relative flex h-full w-[213px] flex-col items-start gap-2.5 px-1.5 py-px",
  },
  {
    name: "NordVPN",
    image: imageNordVpn,
    imageClassName: "relative h-16 w-[201px] aspect-[3.14] object-cover",
    wrapperClassName:
      "relative inline-flex h-fit w-fit items-center gap-2.5 px-1.5 py-px self-start",
  },
  {
    name: "Surfshark",
    image: imageSurfshark,
    imageClassName: "relative self-stretch w-full aspect-[3.14] object-cover",
    wrapperClassName:
      "relative flex h-full w-full flex-col items-center justify-center gap-2.5",
  },
  {
    name: "Private Internet Access",
    image: imagePia,
    imageClassName: "relative h-[31.84px] w-[95px] aspect-[2.98] object-cover",
    wrapperClassName:
      "relative flex h-full w-full flex-col items-center justify-center gap-2.5",
  },
  {
    name: "IPVanish",
    image: imageIpVanish,
    imageClassName: "relative flex-1 self-stretch grow object-cover",
    wrapperClassName:
      "relative flex h-full w-full items-center justify-center gap-2.5 px-[26px] py-0",
  },
];

const comparisonRows = [
  {
    label: "Overall Rating",
    values: ["9.4/10", "9.2/10", "8.9/10", "8.8/10", "8.8/10"],
    heightClassName: "h-[30px]",
  },
  {
    label: "Best For",
    values: [
      "Streaming",
      "Security Settings",
      "Extra Features",
      "TorrentingFire TV Stick",
      "TV Stick",
    ],
    heightClassName: "h-[40.92px]",
  },
  {
    label: "Servers",
    values: ["4,500", "18,651", "3,400", "20,000", "3,400"],
    heightClassName: "h-[40.92px]",
  },
  {
    label: "Countries with\nServers",
    values: ["113", "137", "100", "91", "112"],
    heightClassName: "h-[81.83px]",
  },
];


const headingSixClassName =
  "font-heading-heading6 font-[number:var(--heading-heading6-font-weight)] text-[#3e3e3e] text-[length:var(--heading-heading6-font-size)] tracking-[var(--heading-heading6-letter-spacing)] leading-[var(--heading-heading6-line-height)] [font-style:var(--heading-heading6-font-style)]";

export const VpnComparisonSection = () => {
  const [showMore, setShowMore] = useState(false);

  const columnCount = providers.length + 1;

  const _renderLabel = (label) =>
    label.split("\n").map((line, index) => (
      <span key={`${line}-${index}`}>
        {line}
        {index < label.split("\n").length - 1 ? <br /> : null}
      </span>
    ));

  return (
    <main className="relative flex flex-col items-center justify-end gap-2.5 px-[56px] py-[256px]">
      <section
        className="relative flex w-full max-w-[1440px] flex-col items-center justify-center gap-2.5 px-14 py-0"
        aria-labelledby="vpn-comparison-heading"
      >
        <header className="relative flex w-[1216px] max-w-full flex-col items-start">
          <h1
            id="vpn-comparison-heading"
            className="relative mt-[-1px] self-stretch text-center font-heading-heading1 font-[number:var(--heading-heading1-font-weight)] text-[length:var(--heading-heading1-font-size)] leading-[var(--heading-heading1-line-height)] tracking-[var(--heading-heading1-letter-spacing)] text-[#8b38ff] [font-style:var(--heading-heading1-font-style)]"
          >
            Best VPNs Compared &amp; Reviewed
          </h1>
          <p className="relative self-stretch text-center font-heading-heading3 font-[number:var(--heading-heading3-font-weight)] text-[length:var(--heading-heading3-font-size)] leading-[var(--heading-heading3-line-height)] tracking-[var(--heading-heading3-letter-spacing)] text-[#3e3e3e] [font-style:var(--heading-heading3-font-style)]">
            Best of VPN in 2026
          </p>
        </header>

        <div className="w-full overflow-x-auto p-0 pt-[48px]">
          <div
            className="grid h-fit min-w-[1216px] gap-2.5 grid-rows-[67px_repeat(3,fit-content(100%))_fit-content(100%)_fit-content(100%)]"
            style={{
              gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
            }}
            role="table"
            aria-label="VPN provider comparison"
          >

            <div
              className={`relative flex h-full w-full items-center ${headingSixClassName}`}
              role="columnheader"
            >
              Review Summary
            </div>
            {providers.map((provider) => (
              <div
                key={provider.name}
                className={provider.wrapperClassName}
                role="columnheader"
                aria-label={provider.name}
              >
                <img
                  className={provider.imageClassName}
                  alt={provider.name}
                  src={provider.image.src}
                />
              </div>
            ))}


            {comparisonRows.map((row) => (
              <div className="contents" role="row" key={row.label}>
                <div
                  className={`relative flex h-full w-full items-center ${headingSixClassName}`}
                  role="rowheader"
                >
                  {_renderLabel(row.label)}
                </div>
                {row.values.map((value, index) => (
                  <div
                    className={`relative flex w-full items-center justify-center text-center ${row.heightClassName} ${headingSixClassName} font-medium`}
                    role="cell"
                    key={`${row.label}-${providers[index].name}`}
                  >
                    {value}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex w-full flex-col items-center justify-center gap-2.5 self-stretch px-0 pb-0 pt-6 p-56">
        <Button
          href="#our-mission"
          className="relative inline-flex flex-[0_0_auto] items-center justify-center gap-2.5 rounded-[32px] bg-[#8b38ff] px-5 py-2.5 no-underline "
          aria-label="Discover our mission"
        >
          <span className="relative mt-[-1px] w-fit whitespace-nowrap font-md-md-bold text-[length:var(--md-md-bold-font-size)] font-[number:var(--md-md-bold-font-weight)] leading-[var(--md-md-bold-line-height)] tracking-[var(--md-md-bold-letter-spacing)] text-white [font-style:var(--md-md-bold-font-style)]">
            See fewer VPNs
          </span>
        </Button>
      </section>
    </main>
  );
};
