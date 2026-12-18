import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#EAF5FF] px-5 py-16 transition-colors duration-300 dark:bg-[#05070C] sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 dark:hidden"
        style={{
          background: `
            radial-gradient(
              ellipse at 18% 42%,
              rgba(0, 67, 254, 0.13) 0%,
              transparent 42%
            ),
            radial-gradient(
              ellipse at 82% 25%,
              rgba(125, 190, 255, 0.25) 0%,
              transparent 48%
            ),
            linear-gradient(
              135deg,
              #EAF5FF 0%,
              #DCEEFF 48%,
              #F1F8FF 100%
            )
          `,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
        style={{
          background: `
            radial-gradient(
              ellipse at 18% 42%,
              rgba(0, 67, 254, 0.22) 0%,
              transparent 45%
            ),
            radial-gradient(
              ellipse at 82% 25%,
              rgba(30, 64, 175, 0.25) 0%,
              transparent 50%
            ),
            linear-gradient(
              135deg,
              #05070C 0%,
              #090E1A 52%,
              #05070C 100%
            )
          `,
        }}
      />

      <style>{`
        .nexora-face .face__eyes,
        .nexora-face .face__eye-lid,
        .nexora-face .face__mouth-left,
        .nexora-face .face__mouth-right,
        .nexora-face .face__nose,
        .nexora-face .face__pupil {
          animation: face-in 1s 0.3s forwards;
        }

        .nexora-face .face__eye-lid,
        .nexora-face .face__pupil {
          animation-duration: 4s;
          animation-delay: 1.3s;
          animation-iteration-count: infinite;
        }

        .nexora-face .face__eye-lid {
          animation-name: eye-lid;
        }

        .nexora-face .face__mouth-left {
          animation-name: mouth-left;
        }

        .nexora-face .face__mouth-right {
          animation-name: mouth-right;
        }

        .nexora-face .face__nose {
          animation-name: nose;
        }

        .nexora-face .face__pupil {
          animation-name: pupil;
        }

        @keyframes eye-lid {
          0%, 40%, 45%, 100% {
            transform: translateY(0);
          }

          42.5% {
            transform: translateY(17.5px);
          }
        }

        @keyframes face-in {
          from {
            transform: translateY(112.5px);
          }

          to {
            transform: translateY(15px);
          }
        }

        @keyframes pupil {
          0%, 37.5%, 40%, 45%, 87.5%, 100% {
            stroke-dashoffset: 0;
            transform: translate(0, 0);
          }

          12.5%, 25%, 62.5%, 75% {
            transform: translate(-35px, 0);
          }

          42.5% {
            stroke-dashoffset: 35;
            transform: translate(0, 17.5px);
          }
        }

        @keyframes mouth-left {
          from, 50% {
            stroke-dashoffset: -102;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes mouth-right {
          from, 50% {
            stroke-dashoffset: 102;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes nose {
          from {
            transform: translate(0, 0);
          }

          to {
            transform: translate(0, 22.5px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nexora-face * {
            animation: none !important;
          }

          .not-found-btn {
            transition: none !important;
          }
        }
      `}</style>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="flex items-center justify-center text-[#0043FE] dark:text-[#4F86FF]">
          <svg
            className="nexora-face h-auto w-[250px] sm:w-[310px] lg:w-[360px] xl:w-[400px]"
            viewBox="0 0 320 380"
            fill="none"
            aria-hidden="true"
          >
            <g
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="25"
            >
              <g
                className="face__eyes"
                transform="translate(0,112.5)"
              >
                <g transform="translate(15,0)">
                  <polyline
                    className="face__eye-lid"
                    points="37,0 0,120 75,120"
                  />

                  <polyline
                    className="face__pupil"
                    points="55,120 55,155"
                    strokeDasharray="35 35"
                  />
                </g>

                <g transform="translate(230,0)">
                  <polyline
                    className="face__eye-lid"
                    points="37,0 0,120 75,120"
                  />

                  <polyline
                    className="face__pupil"
                    points="55,120 55,155"
                    strokeDasharray="35 35"
                  />
                </g>
              </g>

              <rect
                className="face__nose"
                x="132.5"
                y="112.5"
                width="55"
                height="155"
                rx="4"
                ry="4"
              />

              <g
                transform="translate(65,334)"
                strokeDasharray="102 102"
              >
                <path
                  className="face__mouth-left"
                  d="M 0 30 C 0 30 40 0 95 0"
                />

                <path
                  className="face__mouth-right"
                  d="M 95 0 C 150 0 190 30 190 30"
                />
              </g>
            </g>
          </svg>
        </div>

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-5 inline-flex items-center rounded-full border border-[#0043FE]/15 bg-white/40 px-4 py-1.5 text-xs font-extrabold tracking-[2px] text-[#0043FE] backdrop-blur-md dark:border-[#4F86FF]/25 dark:bg-[#0B0F19]/80 dark:text-[#7AA7FF]">
            ERROR 404
          </span>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0A1F5C] dark:text-slate-50 sm:text-4xl xl:text-[46px]">
            Oops! Page Not Found
          </h1>

          <p className="mt-5 max-w-[480px] text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
            The page you're looking for doesn't exist or may
            have been moved. Don't worry, there's still plenty
            to explore on Nexora.
          </p>

          <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:justify-start">
            <Link
              to="/"
              className="not-found-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0043FE] px-7 text-sm font-bold text-white shadow-[0_6px_18px_rgba(0,67,254,0.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0036D4] hover:shadow-[0_10px_24px_rgba(0,67,254,0.27)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0043FE]/25 sm:w-auto"
            >
              <svg
                className="h-[18px] w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 10.5L12 3l9 7.5" />
                <path d="M5 9.5V21h14V9.5" />
                <path d="M9 21v-7h6v7" />
              </svg>

              Back to Home
            </Link>

            <Link
              to="/courses"
              className="not-found-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl border border-white/80 bg-white/55 px-7 text-sm font-bold text-[#0A1F5C] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/85 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0043FE]/15 dark:border-slate-700 dark:bg-[#0B0F19]/85 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-[#111827] sm:w-auto"
            >
              Explore Courses

              <svg
                className="h-[18px] w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm lg:justify-start">
            <span>Looking for something else?</span>

           <Link
              to="/courses"
              className="not-found-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl border border-white/80 bg-white/55 px-7 text-sm font-bold text-[#0A1F5C] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/85 hover:text-[#0A1F5C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0043FE]/15 dark:border-slate-700 dark:bg-[#0B0F19]/85 dark:text-slate-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-[#0A1F5C] sm:w-auto"
            >
              Learn more about Nexora
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default NotFound;