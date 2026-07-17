
function BBCLogo() {
  return (
    <span className="flex gap-[3px]">
      {["B", "B", "C"].map((letter, i) => (
        <span
          key={i}
          className="bg-neutral-900 px-1.5 py-0.5 font-sans text-xl font-extrabold text-white sm:text-2xl"
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

function WiredLogo() {
  return (
    <span className="flex">
      {"WIRED".split("").map((letter, i) => (
        <span
          key={i}
          className={`px-1 font-serif text-xl font-bold sm:text-2xl ${
            i === 2
              ? "border-2 border-neutral-900 bg-white text-neutral-900"
              : "bg-neutral-900 text-white"
          }`}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

function NBCLogo() {
  const feathers = [
    { color: "#8e2b8e", rotate: -44 },
    { color: "#e2231a", rotate: -22 },
    { color: "#f6a800", rotate: 0 },
    { color: "#00a651", rotate: 22 },
    { color: "#0072bc", rotate: 44 },
  ];
  return (
    <span className="flex flex-col items-center">
      <svg width="30" height="20" viewBox="0 0 34 22" className="mb-[-2px]">
        {feathers.map((f, i) => (
          <path
            key={i}
            d="M17 20 L17 6.8"
            stroke={f.color}
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${f.rotate} 17 20)`}
          />
        ))}
      </svg>
      <span className="font-serif text-lg font-bold tracking-wide sm:text-xl">NBC</span>
    </span>
  );
}

function MSNLogo() {
  return (
    <span className="flex items-center gap-1 font-serif text-xl text-neutral-900 sm:text-2xl">
      <svg width="18" height="24" viewBox="0 0 20 26" className="text-neutral-900">
        <path
          d="M17 0 C10 4 6 10 9 14 C11 17 6 20 2 26 C10 22 16 16 13 11 C11 8 15 5 17 0 Z"
          fill="currentColor"
        />
      </svg>
      msn
    </span>
  );
}

function ReutersLogo() {
  const dots = Array.from({ length: 24 });
  const radius = 15;
  return (
    <span className="flex items-center gap-1.5 font-sans text-base font-bold tracking-wide sm:text-lg">
      <svg width="26" height="26" viewBox="0 0 30 30">
        {dots.map((_, i) => {
          const angle = (i / dots.length) * Math.PI * 2;
          const cx = 15 + radius * Math.cos(angle);
          const cy = 15 + radius * Math.sin(angle);
          return <circle key={i} cx={cx} cy={cy} r="1.6" fill="currentColor" />;
        })}
      </svg>
      REUTERS
    </span>
  );
}

function FoxNewsLogo() {
  return (
    <span className="flex items-center gap-0.5">
      <span className="text-3xl font-light sm:text-4xl">/</span>
      <span className="relative font-serif text-xs font-extrabold leading-none sm:text-sm">
        FOX
        <br />
        NEWS
        <span className="mt-0.5 block font-sans text-[6px] font-normal tracking-wide sm:text-[7px]">
          channel
        </span>
      </span>
    </span>
  );
}

function TechRadarLogo() {
  return (
    <span className="flex items-end font-sans text-xl sm:text-2xl">
      tech<span className="font-extrabold">radar</span>
      <svg width="16" height="12" viewBox="0 0 18 14" className="mb-1.5 ml-0.5 sm:mb-2">
        <path d="M1 5 Q9 -2 17 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
        <path d="M4 8 Q9 3 14 8" stroke="currentColor" strokeWidth="1.6" fill="none" />
        <circle cx="9" cy="11" r="1.4" fill="currentColor" />
      </svg>
    </span>
  );
}

const LOGOS = [
  { name: "WIRED", render: WiredLogo },
  {
    name: "The New York Times",
    render: () => (
      <span className="font-serif text-xl font-bold sm:text-2xl">The New York Times</span>
    ),
  },
  { name: "BBC", render: BBCLogo },
  {
    name: "CNN",
    render: () => (
      <span className="font-sans text-2xl font-black tracking-tighter sm:text-3xl">CNN</span>
    ),
  },
  {
    name: "Forbes",
    render: () => (
      <span className="font-serif text-2xl font-bold italic sm:text-3xl">Forbes</span>
    ),
  },
  { name: "MSN", render: MSNLogo },
  {
    name: "TechCrunch",
    render: () => <span className="font-sans text-xl font-extrabold sm:text-2xl">TC</span>,
  },
  { name: "Reuters", render: ReutersLogo },
  { name: "NBC", render: NBCLogo },
  {
    name: "Bloomberg",
    render: () => (
      <span className="font-serif text-xl font-extrabold sm:text-2xl">Bloomberg</span>
    ),
  },
  {
    name: "The Wall Street Journal",
    render: () => (
      <span className="font-serif text-base tracking-wide sm:text-lg">
        THE WALL STREET JOURNAL.
      </span>
    ),
  },
  { name: "Fox News", render: FoxNewsLogo },
  {
    name: "TIME",
    render: () => (
      <span className="font-serif text-2xl font-bold tracking-wide sm:text-3xl">TIME</span>
    ),
  },
  { name: "TechRadar", render: TechRadarLogo },
];

export function FeaturedInLogos() {
  return (
    <section className="px-[64px] py-[256px] flex flex-col gap-[64px]">
      <p className=" text-center relative self-stretch font-heading-heading4 font-[number:var(--heading-heading4-font-weight)] text-[#3e3e3e] text-[length:var(--heading-heading4-font-size)] tracking-[var(--heading-heading4-letter-spacing)] leading-[var(--heading-heading4-line-height)] [font-style:var(--heading-heading4-font-style)]">
      Our VPN research has become a trusted benchmark, cited by over 700 leading global publications.
      </p>

      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12 sm:gap-y-10">
        {LOGOS.map((logo) => (
          <div
            key={logo.name}
            aria-label={logo.name}
            className="flex items-center justify-center text-neutral-900"
          >
            {logo.render()}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedInLogos;