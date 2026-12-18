import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import aboutStudentImg from "../assets/images/About.png";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";

const EXPERTS = [
  {
    name: "Elena Rostova",
    experience: "8+ yrs in Product & UI",
    role: "Lead Design Mentor",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Daniel Brooks",
    experience: "10+ yrs in Full-Stack",
    role: "Senior Engineering Instructor",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Nadia Al-Mansoor",
    experience: "7+ yrs in Data & AI",
    role: "Analytics & Strategy Lead",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Marcus Vance",
    experience: "9+ yrs in Growth & Biz",
    role: "Product & Business Coach",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Sophia Lin",
    experience: "6+ yrs in Mobile & UX",
    role: "Mobile Experience Specialist",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Omar Tariq",
    experience: "11+ yrs in Cloud & DevOps",
    role: "Systems & Cloud Mentor",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
  },
];

const COMMUNITY_ITEMS = [
  {
    title: "Share & Debate Ideas",
    badge: "Discussions",
    heightClass: "h-44 sm:h-64 lg:h-72 lg:mt-14",
    description:
      "Discuss perspectives with peers and explore fresh approaches so learning stays lively.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Ask & Answer Together",
    badge: "Q&A",
    heightClass: "h-52 sm:h-72 lg:h-[360px] lg:mt-0",
    description:
      "Ask questions anytime, get practical replies, and unblock concepts faster as a group.",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Collaborative Study",
    badge: "Team Study",
    heightClass: "h-40 sm:h-60 lg:h-64 lg:mt-20",
    description:
      "Study side by side, exchange notes, and keep energy high without boredom.",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Full Learning Community",
    badge: "Community",
    heightClass: "h-48 sm:h-72 lg:h-[330px] lg:mt-6",
    description:
      "Grow inside a complete learning community where momentum and support never stop.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
  },
];

const LADDER_STEPS = [
  {
    step: "01",
    title: "Clear Foundations",
    description:
      "We start with focused, practical building blocks so every learner grasps core concepts without friction.",
    ladderShift: "lg:mt-24",
  },
  {
    step: "02",
    title: "Guided Practice",
    description:
      "We connect lessons to real scenarios, interactive exercises, and peer discussions that reinforce retention.",
    ladderShift: "lg:mt-12",
  },
  {
    step: "03",
    title: "Confident Mastery",
    description:
      "We help you apply skills independently, track progress, and keep growing continuously at your own pace.",
    ladderShift: "lg:mt-0",
  },
];

const MOTION_ITEMS = [
  {
    label: "Live Motion",
    title: "Animated Study Flow",
    description:
      "Smooth transitions, floating accents, and responsive states keep every section dynamic.",
  },
  {
    label: "Interactive Energy",
    title: "Engaging Visual Cues",
    description:
      "Subtle motion highlights key ideas and makes moving through lessons feel effortless.",
  },
  {
    label: "Continuous Momentum",
    title: "Active Learning Rhythm",
    description:
      "Designed to keep attention sharp and turn daily study sessions into an exciting habit.",
  },
];

const About = () => {
  const navigate = useNavigate();
  const [hoveredExpert, setHoveredExpert] = useState(null);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-surface text-navy transition-colors duration-300 dark:bg-[#060913] dark:text-slate-100">
      <style>{`
        @keyframes nxFloatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes nxPulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.75; }
        }
        @keyframes nxSlideLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }
        .nx-float-slow {
          animation: nxFloatSlow 4.2s ease-in-out infinite;
        }
        .nx-pulse-glow {
          animation: nxPulseGlow 3.6s ease-in-out infinite;
        }
        .nx-slide-line {
          animation: nxSlideLine 2.7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .nx-float-slow,
          .nx-pulse-glow,
          .nx-slide-line {
            animation: none;
          }
        }
      `}</style>

      <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />

      <main className="pb-16 pt-20 sm:pt-24">
        <section className="w-full bg-navy py-12 text-primary-foreground dark:border-b dark:border-slate-800/80 dark:bg-[#0B0F19] sm:py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground/90 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  About Nexora
                </span>
                <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl dark:text-white">
                  Modern learning built for clarity and real growth
                </h1>
                <p className="mt-4 text-sm leading-7 text-primary-foreground/80 dark:text-slate-400 sm:text-base">
                  Nexora brings structured courses, saved learning lists, and progress tracking together in one fast, intuitive workspace.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary-foreground/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <span aria-hidden="true">←</span>
                  <span>Go back</span>
                </button>

                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/25 transition hover:bg-[#386BFF]"
                >
                  <span>Explore courses</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary dark:bg-[#386BFF]/15 dark:text-[#386BFF]">
              <span>✦</span>
              <span>Mission &amp; Vision</span>
            </span>
            <h2 className="mt-3 text-2xl font-black text-navy dark:text-white sm:text-4xl">
              Built for focus, structure, and real progress
            </h2>
          </div>

          <section className="relative flex flex-col items-center justify-center gap-8 md:flex-row md:items-stretch md:gap-4 lg:gap-8">
            <div className="group relative flex h-72 w-72 shrink-0 flex-col items-center justify-center rounded-full border border-[#0043FE]/20 bg-gradient-to-br from-white via-[#F5F8FF] to-[#E6F0FF] p-8 text-center shadow-[0_20px_50px_-15px_rgba(16,42,86,0.18)] transition-all duration-500 hover:-translate-y-2 hover:border-[#0043FE]/50 hover:shadow-[0_25px_60px_-15px_rgba(0,67,254,0.28)] dark:border-[#386BFF]/25 dark:from-[#0B0F19] dark:via-[#0F172A] dark:to-[#102A56]/50 dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] sm:h-80 sm:w-80">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0043FE] text-sm font-black text-white shadow-md shadow-[#0043FE]/30 dark:bg-[#386BFF]">
                01
              </span>
              <h3 className="text-lg font-black text-navy dark:text-white sm:text-xl">
                Our Mission
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-muted dark:text-slate-300 sm:text-sm">
                Keeping saved courses, enrolled tracks, and daily study flow organized in one clear place.
              </p>
            </div>

            <div className="group relative z-10 flex h-80 w-80 shrink-0 flex-col items-center justify-center rounded-full border border-[#386BFF]/40 bg-gradient-to-br from-[#0043FE] via-[#102A56] to-[#0B1936] p-9 text-center text-white shadow-[0_25px_65px_-12px_rgba(0,67,254,0.45)] transition-all duration-500 hover:-translate-y-2.5 hover:shadow-[0_30px_75px_-12px_rgba(56,107,255,0.55)] sm:h-[360px] sm:w-[360px] md:-my-4">
              <div
                className="pointer-events-none absolute inset-3 rounded-full border border-white/15"
                aria-hidden="true"
              />
              <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-sm font-black text-white backdrop-blur-xs">
                02
              </span>
              <h3 className="text-xl font-black text-white sm:text-2xl">
                Structured Paths
              </h3>
              <p className="mt-3 text-xs leading-6 text-[#DCE7FF]/90 sm:text-sm">
                No more jumping between scattered resources. Every lesson and habit is built to keep momentum high.
              </p>
              <Link
                to="/courses"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#102A56] transition hover:bg-[#DCE7FF]"
              >
                <span>Explore</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="group relative flex h-72 w-72 shrink-0 flex-col items-center justify-center rounded-full border border-[#0043FE]/20 bg-gradient-to-br from-white via-[#F5F8FF] to-[#E6F0FF] p-8 text-center shadow-[0_20px_50px_-15px_rgba(16,42,86,0.18)] transition-all duration-500 hover:-translate-y-2 hover:border-[#0043FE]/50 hover:shadow-[0_25px_60px_-15px_rgba(0,67,254,0.28)] dark:border-[#386BFF]/25 dark:from-[#0B0F19] dark:via-[#0F172A] dark:to-[#102A56]/50 dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] sm:h-80 sm:w-80">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0043FE] text-sm font-black text-white shadow-md shadow-[#0043FE]/30 dark:bg-[#386BFF]">
                03
              </span>
              <h3 className="text-lg font-black text-navy dark:text-white sm:text-xl">
                Our Vision
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-muted dark:text-slate-300 sm:text-sm">
                A distraction-free space with seamless light &amp; dark modes that adapts to your pace on any screen.
              </p>
            </div>
          </section>
        </div>

        <section className="mt-16 w-full sm:mt-24">
          <div className="mx-auto mb-5 flex w-full max-w-7xl flex-col justify-between gap-2 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary dark:text-[#386BFF]">
                Expert Instructors
              </p>
              <h2 className="mt-1.5 text-2xl font-black text-navy dark:text-white sm:text-4xl">
                Learn from experienced specialists
              </h2>
            </div>
            <p className="hidden text-xs font-semibold text-muted dark:text-slate-400 md:block md:text-sm">
              Hover an instructor column to widen
            </p>
          </div>

          <div
            onMouseLeave={() => setHoveredExpert(null)}
            className="grid w-full grid-cols-2 gap-2.5 px-4 sm:grid-cols-3 sm:gap-3 sm:px-6 md:flex md:h-[420px] md:flex-row md:gap-0 md:overflow-hidden md:px-0"
          >
            {EXPERTS.map((expert, idx) => {
              const isActive = hoveredExpert === idx;
              const isDimmed = hoveredExpert !== null && !isActive;

              return (
                <div
                  key={expert.name}
                  onMouseEnter={() => setHoveredExpert(idx)}
                  className={`relative h-44 overflow-hidden rounded-2xl transition-[flex] duration-500 ease-out sm:h-52 md:h-full md:min-h-0 md:rounded-none ${
                    isActive
                      ? "md:flex-[1.65]"
                      : isDimmed
                      ? "md:flex-[0.88]"
                      : "md:flex-1"
                  }`}
                >
                  <img
                    src={expert.image}
                    alt={expert.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/90 via-[#060913]/25 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
                    <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide backdrop-blur-xs sm:px-3 sm:py-1 sm:text-[11px]">
                      {expert.experience}
                    </span>
                    <h3 className="mt-1.5 truncate text-sm font-black tracking-tight text-white sm:mt-2 sm:text-xl">
                      {expert.name}
                    </h3>
                    <p className="truncate text-[11px] font-medium text-slate-300 sm:text-xs">
                      {expert.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mx-auto w-full max-w-7xl space-y-16 px-4 pt-16 sm:space-y-24 sm:px-6 sm:pt-24 lg:px-8">
          <section>
            <div className="mb-7 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary dark:text-[#386BFF]">
                Learning Community
              </p>
              <h2 className="mt-1.5 text-2xl font-black text-navy dark:text-white sm:text-4xl">
                Discuss ideas, ask questions, and stay energized
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-400 sm:text-base">
                Collaborate with fellow students, share viewpoints, ask questions, and feel part of a complete learning community where boredom has no place.
              </p>
            </div>

            <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:grid-cols-4">
              {COMMUNITY_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="group flex flex-col"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-2xl transition-transform duration-300 ease-out sm:rounded-3xl lg:group-hover:-translate-y-1 ${item.heightClass}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-transparent to-transparent" />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold text-navy dark:bg-[#0B0F19]/90 dark:text-slate-100 sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[11px]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-extrabold text-navy dark:text-white sm:mt-4 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted dark:text-slate-400 sm:mt-1.5 sm:text-sm sm:leading-6">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary dark:text-[#386BFF]">
                How We Build &amp; Teach
              </p>
              <h2 className="mt-1.5 text-2xl font-black text-navy dark:text-white sm:text-4xl">
                Step by step up the learning ladder
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
              {LADDER_STEPS.map((item) => (
                <div
                  key={item.step}
                  className={`relative border-l-2 border-primary/40 pl-5 transition-transform duration-300 hover:-translate-y-1 dark:border-[#386BFF]/50 ${item.ladderShift}`}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-sm font-black text-white shadow-md shadow-primary/25 dark:bg-[#386BFF]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="relative overflow-visible rounded-3xl bg-gradient-to-br from-navy via-[#0F2354] to-primary px-6 py-10 text-white dark:from-[#0B0F19] dark:via-[#111D3B] dark:to-[#0B0F19] sm:px-10 sm:py-12 lg:pr-52 xl:pr-60">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <div className="nx-pulse-glow absolute -right-14 -top-14 h-60 w-60 rounded-full bg-[#386BFF]/40 blur-2xl" />
              <div className="nx-float-slow absolute -bottom-16 -left-14 h-64 w-64 rounded-full bg-cyan-400/20 blur-2xl" />
            </div>

            <img
              src={aboutStudentImg}
              alt="Nexora learner with headphones and laptop"
              className="pointer-events-none relative z-20 mx-auto mt-7 h-auto max-h-[290px] w-auto object-contain sm:max-h-[320px] lg:absolute lg:-bottom-8 lg:-right-28 lg:mt-0 lg:max-h-[410px] xl:-bottom-10 xl:-right-32 xl:max-h-[440px]"
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="nx-float-slow inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                  <span>✦</span>
                  <span>Animated Learning</span>
                </span>
                <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-4xl">
                  Lively motion that keeps every session engaging
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                  Smooth motion, fluid transitions, and dynamic visual energy keep your learning experience active from start to finish.
                </p>
              </div>

              <Link
                to="/courses"
                className="nx-float-slow inline-flex w-fit shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-navy shadow-lg transition hover:bg-ice active:scale-95"
              >
                <span>Start Learning</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {MOTION_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className="group transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="nx-slide-line h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-white to-blue-300"
                      style={{ animationDelay: `${idx * 0.5}s` }}
                    />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-200">
                    {item.label}
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-white transition-transform duration-300 group-hover:translate-x-1">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-slate-200 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
