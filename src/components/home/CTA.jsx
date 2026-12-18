import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";

// Optional: put a high-res photo in src/images/ and uncomment these two lines
// import bgImage from "../../images/cta-bg.jpg";
const bgImage = null;

const perks = [
  "Lifetime access to every course you enroll in",
  "Certificate of completion",
  "Learn at your own pace, on any device",
];

function CTA() {
  const navigate = useNavigate();

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EEF4FF] to-[#E3EEFF] px-4 py-14 transition-colors duration-300 dark:from-[#060913] dark:via-[#0A1020] dark:to-[#060913] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <style>{`
        .nx-cta-card {
          width: 100%;
          max-width: 360px;
          min-height: 210px;
          padding: 0.75rem 1rem 1.25rem;
          background: rgba(198, 198, 198, 0.34);
          border-radius: 8px;
          backdrop-filter: blur(5px);
          border-bottom: 3px solid rgba(255, 255, 255, 0.440);
          border-left: 2px rgba(255, 255, 255, 0.545) outset;
          box-shadow: -40px 50px 30px rgba(0, 0, 0, 0.280);
          transform: skewX(10deg);
          transition: .4s;
          overflow: hidden;
          color: white;
        }

        .nx-cta-card:hover,
        .nx-cta-card:focus-within {
          min-height: 410px;
          transform: skew(0deg);
        }

        .nx-cta-align {
          padding: 0.75rem;
          display: flex;
          flex-direction: row;
          gap: 5px;
          align-self: flex-start;
        }

        .nx-cta-red {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: #ff605c;
          box-shadow: -5px 5px 5px rgba(0, 0, 0, 0.280);
        }

        .nx-cta-yellow {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: #ffbd44;
          box-shadow: -5px 5px 5px rgba(0, 0, 0, 0.280);
        }

        .nx-cta-green {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: #00ca4e;
          box-shadow: -5px 5px 5px rgba(0, 0, 0, 0.280);
        }

        .nx-cta-card h1 {
          text-align: center;
          margin: 0.5rem 1rem 0.25rem;
          color: rgb(218, 244, 237);
          text-shadow: -10px 5px 10px rgba(0, 0, 0, 0.573);
        }

        .nx-cta-body {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: max-height 0.45s ease, opacity 0.4s ease;
        }

        .nx-cta-card:hover .nx-cta-body,
        .nx-cta-card:focus-within .nx-cta-body {
          max-height: 420px;
          opacity: 1;
        }

        @media (max-width: 1023px) {
          .nx-cta-card {
            transform: skew(0deg);
            min-height: auto;
            box-shadow: 0 20px 45px rgba(0, 0, 0, 0.28);
          }

          .nx-cta-body {
            max-height: 420px;
            opacity: 1;
          }
        }
      `}</style>

      {/* Outer Navy & Blue Glows Surrounding CTA */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#102A56]/18 blur-3xl dark:bg-[#1E3A8A]/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 -right-24 h-80 w-80 rounded-full bg-[#0043FE]/16 blur-3xl dark:bg-[#386BFF]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-96 rounded-full bg-[#102A56]/15 blur-3xl dark:bg-[#1E3A8A]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#386BFF]/18 blur-3xl dark:bg-[#0043FE]/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#102A56]/25 bg-[#102A56] shadow-[0_24px_60px_-15px_rgba(16,42,86,0.3)] dark:border-[#1E3A8A]/50 dark:bg-[#0B0F19] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]">
        {/* Background image (optional) + navy & blue gradient */}
        {bgImage && (
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0043FE]/90 via-[#102A56]/92 to-[#0B1936]" />

        {/* Inner Blue Glows */}
        <div
          className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[#386BFF]/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/3 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-[#0043FE]/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-6 h-80 w-80 rounded-full bg-[#386BFF]/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-12 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-2 lg:gap-8 lg:px-16 lg:py-24">
          {/* Text side */}
          <div className="text-center lg:text-start">
            <span className="inline-block rounded-full bg-[#102A56]/75 px-4 py-1.5 text-sm font-bold text-[#DCE7FF] ring-1 ring-[#386BFF]/35">
              Start Learning Today
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#DCE7FF]/90 sm:text-lg lg:mx-0">
              Join thousands of students who have leveled up their skills with
              Nexora. Pick the right course for you and start building your
              future today.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
              <button
                onClick={() => navigate("/courses")}
                className="rounded-xl bg-white px-8 py-3.5 text-base font-bold text-[#0043FE] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DCE7FF] hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#386BFF]/40 active:scale-95"
              >
                Explore Courses
              </button>
              <button
                onClick={() => navigate("/about")}
                className="rounded-xl border-2 border-[#386BFF]/60 bg-[#102A56]/50 px-8 py-3.5 text-base font-bold text-white transition-all duration-300 hover:border-[#386BFF] hover:bg-[#102A56]/80 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#386BFF]/40 active:scale-95"
              >
                About Us
              </button>
            </div>
          </div>

          {/* Card side */}
          <div className="flex justify-center lg:justify-end lg:pe-8">
            <div tabIndex={0} className="nx-cta-card">
              <div className="nx-cta-align">
                <span className="nx-cta-red" />
                <span className="nx-cta-yellow" />
                <span className="nx-cta-green" />
              </div>

              <div className="flex flex-col items-center px-3 pb-3 pt-1 text-center">
                <img
                  src={logo}
                  alt="Nexora logo"
                  className="h-14 w-auto object-contain brightness-0 invert sm:h-16"
                />
                <h1>Learn Beyond Limits</h1>
              </div>

              <div className="nx-cta-body px-3">
                <ul className="space-y-2.5 pb-4 pt-2">
                  {perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm text-[#DCE7FF]"
                    >
                      <svg
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#00ca4e]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate("/courses")}
                  className="w-full rounded-lg bg-[#0043FE] py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#386BFF] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#386BFF]/50 active:scale-95"
                >
                  Get Started Free
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;