import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Layout/Navbar";
import { useLanguageStore } from "../../store/languageStore";

import hero from "../../assets/images/hero.png";

const MOBILE_HERO_BG =
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const ArrowIcon = (props) => (
  <svg {...iconProps} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const PlayIcon = (props) => (
  <svg {...iconProps} {...props}>
    <path d="M8 5v14l11-7L8 5Z" />
  </svg>
);

const CapIcon = (props) => (
  <svg {...iconProps} {...props}>
    <path d="M2 9l10-5 10 5-10 5L2 9Z" />
    <path d="M6 11v5c3 2 9 2 12 0v-5" />
  </svg>
);

const HERE_LETTERS = ["H", "e", "r", "e"];
const ARABIC_STATIC_PHRASE = "هنا   ";

const Hero = () => {
  const storeLanguage = useLanguageStore((state) => state.language);
  const [isArabic, setIsArabic] = useState(() =>
    (storeLanguage || document.documentElement.lang || "en")
      .toLowerCase()
      .startsWith("ar")
  );

  useEffect(() => {
    const updateLangState = () => {
      const activeLang =
        useLanguageStore.getState().language ||
        document.documentElement.lang ||
        "en";
      setIsArabic(activeLang.toLowerCase().startsWith("ar"));
    };

    updateLangState();

    const observer = new MutationObserver(updateLangState);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    window.addEventListener("languagechange", updateLangState);

    return () => {
      observer.disconnect();
      window.removeEventListener("languagechange", updateLangState);
    };
  }, [storeLanguage]);

  return (
    <>
      <style>{`
        .nx-hero-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
        }

        @keyframes nx-left {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .nx-left {
          opacity: 0;
          animation: nx-left .8s cubic-bezier(.22,1,.36,1) forwards;
        }

        @keyframes nx-letter {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(.6);
          }

          10% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }

          68% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }

          80%, 100% {
            opacity: 0;
            transform: translateY(-10px) scale(.8);
          }
        }

        .nx-letter {
          display: inline-block;
          opacity: 0;
          animation: nx-letter 4.4s ease-in-out infinite;
        }

        .nx-ar-hero-text {
          opacity: 1 !important;
          animation: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .nx-left {
            animation: none !important;
            opacity: 1;
          }

          .nx-letter {
            animation: none !important;
            opacity: 1;
          }
        }
      `}</style>

      <Navbar />

      <section
        className={`relative isolate flex min-h-[620px] w-full items-center overflow-x-hidden bg-white pb-10 pt-24 sm:min-h-[680px] sm:pb-12 sm:pt-28 lg:min-h-[760px] lg:pt-[130px] ${
          isArabic ? "justify-center" : ""
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <img
            src={MOBILE_HERO_BG}
            alt=""
            className="nx-hero-image md:hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#102A56]/75 via-[#0043FE]/45 to-[#102A56]/80 md:hidden" />

          <img
            src={hero}
            alt=""
            className="nx-hero-image hidden md:block"
          />
          {isArabic && (
            <div className="absolute inset-0 hidden bg-white/30 md:block" />
          )}
        </div>

        <div
          className={`relative z-10 mx-auto w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8 ${
            isArabic
              ? "flex max-w-5xl justify-center text-center"
              : "grid lg:grid-cols-2"
          }`}
        >
          <div
            className={
              isArabic
                ? "nx-ar-hero-text flex max-w-2xl flex-col items-center"
                : "max-w-xl"
            }
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-[#0043FE]/15 bg-white/90 py-1 pl-1.5 pr-3.5 text-xs font-semibold text-[#0043FE] shadow-md shadow-[#0043FE]/10 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-[#0043FE]/40 hover:shadow-lg sm:py-1.5 sm:pl-2 sm:pr-4 sm:text-sm ${
                isArabic ? "nx-ar-hero-text" : "nx-left"
              }`}
            >
              <span className="relative grid h-5 w-5 place-items-center rounded-full bg-[#0043FE] text-white sm:h-6 sm:w-6">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#0043FE]/30" />
                <CapIcon className="relative h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              Learn. Grow. Succeed.
            </span>

            <h1
              className={`mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:mt-6 sm:text-5xl md:text-[#102A56] lg:text-6xl ${
                isArabic
                  ? "nx-ar-hero-text"
                  : "nx-left [animation-delay:.15s]"
              }`}
            >
              Your Next Skill
              <span className="block">
                {!isArabic && "Is "}
                {isArabic ? (
                  <span className="mt-2 inline-block not-italic text-[#93B4FF] md:text-[#0043FE]">
                    {ARABIC_STATIC_PHRASE}
                  </span>
                ) : (
                  <em
                    className="inline-block not-italic text-[#93B4FF] md:text-[#0043FE]"
                    aria-label="Here"
                  >
                    {HERE_LETTERS.map((letter, index) => (
                      <span
                        key={index}
                        aria-hidden="true"
                        className="nx-letter"
                        style={{
                          animationDelay: `${index * 0.35}s`,
                        }}
                      >
                        {letter}
                      </span>
                    ))}
                  </em>
                )}
              </span>
            </h1>

            <p
              className={`mt-4 max-w-md text-sm font-semibold leading-6 text-white/95 sm:mt-6 sm:text-base sm:leading-7 md:text-[#334B70] ${
                isArabic
                  ? "nx-ar-hero-text border-0 px-0"
                  : "nx-left border-l-4 border-[#93B4FF] pl-3.5 [animation-delay:.3s] sm:pl-4 md:border-[#0043FE]"
              }`}
              style={{
                textShadow: "0 2px 5px rgba(16, 42, 86, 0.12)",
              }}
            >
              Discover world-class courses, learn at your own pace, and unlock new opportunities with Nexora.
            </p>

            <div
              className={`mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4 ${
                isArabic
                  ? "nx-ar-hero-text justify-center"
                  : "nx-left [animation-delay:.45s]"
              }`}
            >
              <Link
                to="/courses"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0043FE] to-[#386BFF] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#0043FE]/30 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0043FE]/40 active:scale-95 sm:px-7 sm:py-3.5 sm:text-base"
              >
                Explore Courses
                <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>

              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-[#102A56]/15 bg-white/90 px-5 py-2.5 text-sm font-bold text-[#102A56] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#0043FE] hover:text-[#0043FE] active:scale-95 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-base"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0043FE]/10 text-[#0043FE] transition group-hover:bg-[#0043FE] group-hover:text-white sm:h-7 sm:w-7">
                  <PlayIcon className="h-3 w-3" />
                </span>
                Learn More
              </Link>
            </div>

            <div
              className={`mt-7 flex justify-center sm:mt-10 ${
                isArabic ? "nx-ar-hero-text" : "nx-left [animation-delay:.6s]"
              }`}
            >
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#0043FE]/15 bg-white/90 px-4 py-2.5 shadow-lg shadow-[#0043FE]/15 backdrop-blur sm:gap-4 sm:px-6 sm:py-3">
                <span className="bg-gradient-to-r from-[#0043FE] to-[#386BFF] bg-clip-text text-2xl font-black tracking-tight text-transparent sm:text-3xl">
                  10K+
                </span>

                <span className="h-7 w-px bg-[#0043FE]/20 sm:h-8" />

                <span className="text-xs font-bold leading-4 text-[#102A56] sm:text-sm sm:leading-5">
                  Students
                  <br />
                  Already Benefited
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
