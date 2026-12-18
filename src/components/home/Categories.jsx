const FALLBACK_ICON = "https://cdn.simpleicons.org/coursera";

const partnersRows = [
  // Row 1
  [
    {
      name: "Google",
      src: "https://cdn.simpleicons.org/google",
      fallbackSrc: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    },
    {
      name: "Microsoft",
      src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/microsoft",
    },
    {
      name: "University of Michigan",
      src: "https://upload.wikimedia.org/wikipedia/commons/9/93/Michigan_Wolverines_logo.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "IBM",
      src: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/ibm",
    },
    {
      name: "Yale University",
      src: "https://upload.wikimedia.org/wikipedia/commons/0/07/Yale_University_Shield_1.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Meta",
      src: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/meta",
    },
    {
      name: "Imperial College London",
      src: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Imperial_College_London_new_logo.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Amazon Web Services",
      src: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
      fallbackSrc: FALLBACK_ICON,
    },
  ],

  // Row 2
  [
    {
      name: "University of Pennsylvania",
      src: "https://upload.wikimedia.org/wikipedia/commons/9/92/UPenn_shield_with_banner.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Adobe",
      src: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_logo.png",
      fallbackSrc: "https://cdn.simpleicons.org/adobe",
    },
    {
      name: "Stanford University",
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Stanford_Cardinal_logo.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Intel",
      src: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282006-2020%29.svg",
      fallbackSrc: "https://cdn.simpleicons.org/intel",
    },
    {
      name: "DeepLearning.AI",
      src: "https://upload.wikimedia.org/wikipedia/commons/6/6a/DeepLearning.AI_logo.png",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "University of Illinois",
      src: "https://upload.wikimedia.org/wikipedia/commons/a/af/University_of_Illinois_at_Urbana-Champaign_wordmark.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Salesforce",
      src: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/salesforce",
    },
    {
      name: "OpenAI",
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/openai",
    },
  ],

  // Row 3
  [
    {
      name: "SAP",
      src: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/sap",
    },
    {
      name: "IIT Bombay",
      src: "https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Google",
      src: "https://cdn.simpleicons.org/google",
      fallbackSrc: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    },
    {
      name: "IBM",
      src: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/ibm",
    },
    {
      name: "University of Michigan",
      src: "https://upload.wikimedia.org/wikipedia/commons/9/93/Michigan_Wolverines_logo.svg",
      fallbackSrc: FALLBACK_ICON,
    },
    {
      name: "Meta",
      src: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/meta",
    },
    {
      name: "Microsoft",
      src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      fallbackSrc: "https://cdn.simpleicons.org/microsoft",
    },
    {
      name: "Yale University",
      src: "https://upload.wikimedia.org/wikipedia/commons/0/07/Yale_University_Shield_1.svg",
      fallbackSrc: FALLBACK_ICON,
    },
  ],
];

function LogoCard({ partner }) {
  const handleImageError = (event) => {
    const img = event.currentTarget;
    const fallback = img.dataset.fallback;

    if (fallback && img.src !== fallback) {
      img.src = fallback;
      return;
    }

    img.style.display = "none";
  };

  return (
    <div
      className="flex h-[72px] w-[156px] shrink-0 items-center justify-center gap-2.5
      rounded-2xl border border-slate-100 bg-white px-3.5
      shadow-[0_5px_20px_rgba(0,67,254,0.05)]
      transition-all duration-300 hover:-translate-y-1
      hover:border-blue-200 hover:shadow-[0_10px_28px_rgba(0,67,254,0.12)]
      dark:border-slate-800 dark:bg-[#0B0F19] dark:hover:border-[#386BFF]/50 sm:h-[78px] sm:w-[176px]"
    >
      <img
        src={partner.src}
        data-fallback={partner.fallbackSrc || FALLBACK_ICON}
        alt={partner.name}
        title={partner.name}
        loading="eager"
        decoding="async"
        className="max-h-8 max-w-9 shrink-0 object-contain sm:max-h-9 sm:max-w-10"
        onError={handleImageError}
      />

      <span className="truncate text-xs font-bold text-[#102A56] dark:text-slate-200">
        {partner.name}
      </span>
    </div>
  );
}

function MovingRow({ partners, reverse = false, duration = 35 }) {
  const repeatedPartners = [...partners, ...partners];

  return (
    <div dir="ltr" className="relative w-full overflow-hidden">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent dark:from-[#060913] sm:w-16"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent dark:from-[#060913] sm:w-16"
        aria-hidden="true"
      />

      <div
        className={`flex w-max items-center gap-4 sm:gap-5 ${
          reverse ? "animate-partners-right" : "animate-partners-left"
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {repeatedPartners.map((partner, index) => (
          <LogoCard
            key={`${partner.name}-${index}`}
            partner={partner}
          />
        ))}
      </div>
    </div>
  );
}

export default function Categories() {
  return (
    <section
      className="relative w-full overflow-hidden bg-white pt-10 pb-16 transition-colors duration-300 dark:bg-[#060913] sm:pt-12 sm:pb-20"
      id="partners"
    >
      <style>{`
        @keyframes partners-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes partners-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .animate-partners-left {
          animation: partners-left linear infinite;
        }

        .animate-partners-right {
          animation: partners-right linear infinite;
        }

        .animate-partners-left:hover,
        .animate-partners-right:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-partners-left,
          .animate-partners-right {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto mb-10 max-w-3xl px-4 text-center sm:px-6">
        <span className="mb-4 inline-block rounded-full bg-blue-50 px-5 py-2
          text-xs font-semibold tracking-wide text-[#0043FE] dark:bg-slate-900 dark:text-[#386BFF] sm:text-sm">
          OUR LEARNING PARTNERS
        </span>

        <h2 className="text-3xl font-bold tracking-tight text-[#102A56]
          dark:text-white sm:text-4xl lg:text-5xl">
          Learn from the <span className="text-[#0043FE] dark:text-[#386BFF]">Best</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7
          text-slate-500 dark:text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
          Explore knowledge and build your future with courses from
          world-renowned universities and leading companies.
        </p>
      </div>

      <div className="flex w-full flex-col gap-4 sm:gap-5">
        <MovingRow
          partners={partnersRows[0]}
          duration={42}
        />

        <MovingRow
          partners={partnersRows[1]}
          reverse
          duration={48}
        />

        <MovingRow
          partners={partnersRows[2]}
          duration={45}
        />
      </div>
    </section>
  );
}