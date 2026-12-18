import { useEffect, useRef, useState } from "react";

const icons = {
  play: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 8.5l5 3.5-5 3.5v-7z"
      />
    </>
  ),
  cap: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 14l9-5-9-5-9 5 9 5z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
      />
    </>
  ),
  clock: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  ),
  badge: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
    />
  ),
  users: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
    />
  ),
  refresh: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
    />
  ),
};

const features = [
  {
    icon: "play",
    title: "High-Quality Courses",
    text: "Structured video lessons that take you to mastery step by step.",
  },
  {
    icon: "cap",
    title: "Expert Instructors",
    text: "Learn from professionals with years of real-world experience.",
  },
  {
    icon: "clock",
    title: "Flexible Learning",
    text: "Study at your own pace, anytime, on any device.",
  },
  {
    icon: "badge",
    title: "Certified Completion",
    text: "Earn certificates that strengthen your resume.",
  },
  {
    icon: "users",
    title: "Supportive Community",
    text: "Connect with peers and mentors and grow together.",
  },
  {
    icon: "refresh",
    title: "Always Up to Date",
    text: "Content updated to match today's job market.",
  },
];

const stats = [
  { end: 10000, suffix: "+", label: "Enrolled Students", icon: "users" },
  { end: 50, suffix: "+", label: "Courses Available", icon: "play" },
  { end: 20, suffix: "+", label: "Expert Instructors", icon: "cap" },
  { end: 4.8, decimals: 1, suffix: "", label: "Average Rating", icon: "badge" },
];

function useArabicLang() {
  const [isArabic, setIsArabic] = useState(() =>
    (document.documentElement.lang || "en").toLowerCase().startsWith("ar")
  );

  useEffect(() => {
    const syncLang = () => {
      const langAttr = document.documentElement.lang || "";
      const dirAttr = document.documentElement.dir || "";
      setIsArabic(
        langAttr.toLowerCase().startsWith("ar") || dirAttr.toLowerCase() === "rtl"
      );
    };

    syncLang();
    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => observer.disconnect();
  }, []);

  return isArabic;
}

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function formatArabicStat(end, decimals = 0, suffix = "") {
  const numText =
    end >= 1000
      ? `${new Intl.NumberFormat("ar-EG").format(end / 1000)} ألف`
      : new Intl.NumberFormat("ar-EG", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }).format(end);

  return `${numText}${suffix}`;
}

function Counter({ end, suffix, start, isArabic, decimals = 0, duration = 3000 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (isArabic) {
      setValue(end);
      return;
    }

    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(
        decimals ? +(eased * end).toFixed(decimals) : Math.floor(eased * end)
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration, decimals, isArabic]);

  if (isArabic) {
    return (
      <span translate="no" className="notranslate">
        {formatArabicStat(end, decimals, suffix)}
      </span>
    );
  }

  const display =
    end >= 1000
      ? `${(value / 1000).toFixed(value >= end ? 0 : 1)}K`
      : decimals
      ? value.toFixed(decimals)
      : value;

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

function WhyNexora() {
  const isArabic = useArabicLang();
  const [gridRef, gridIn] = useInView(0.15);
  const [statsRef, statsIn] = useInView(0.3);
  const [imgRef, imgIn] = useInView(0.2);
  const [headRef, headIn] = useInView(0.3);

  return (
    <section className="relative overflow-hidden bg-[#F7F9FC] pt-16 font-['Tajawal',sans-serif] transition-colors duration-300 dark:bg-[#060913] sm:pt-20 lg:pt-28">
      {/* خلفية ناعمة */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#0043FE]/10 blur-3xl dark:bg-[#102A56]/40" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#102A56]/10 blur-3xl dark:bg-[#1E3A8A]/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* الصورة - يسار */}
          <div
            ref={imgRef}
            className={`relative transition-all duration-1000 ease-out lg:col-span-5 ${
              imgIn ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"
            }`}
          >
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-[#102A56]/20 dark:shadow-[#060913]/80">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85"
                alt="Graduates celebrating their certificates"
                className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[640px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/75 via-transparent to-transparent dark:from-[#060913]/85" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-medium text-white/80">
                  Class of 2026
                </p>
                <p className="mt-1 text-xl font-bold sm:text-2xl">
                  Real learners. Real results.
                </p>
              </div>
            </div>

            {/* بطاقة عائمة */}
            <div className="absolute -right-4 top-8 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl transition-colors duration-300 dark:border-[#1E3A8A]/40 dark:bg-[#0B0F19] sm:flex lg:-right-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F0FF] text-[#0043FE] dark:bg-[#102A56] dark:text-[#7FA4FF]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  {icons.badge}
                </svg>
              </div>
              <div>
                <p className="text-lg font-extrabold leading-none text-[#102A56] dark:text-[#DCE7FF]">
                  4.9/5
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-[#9BB6F0]">
                  Student satisfaction
                </p>
              </div>
            </div>
          </div>

          {/* المحتوى - يمين */}
          <div
            ref={headRef}
            className={`transition-all delay-200 duration-1000 ease-out lg:col-span-7 ${
              headIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F0FF] px-4 py-1.5 text-sm font-bold text-[#0043FE] dark:bg-[#102A56]/80 dark:text-[#7FA4FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0043FE] dark:bg-[#7FA4FF]" />{" "}
              Why Nexora?
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102A56] dark:text-white sm:text-4xl lg:text-5xl">
              Learning designed to take you{" "}
              <span className="text-[#0043FE] dark:text-[#386BFF]">
                further
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#B8CCF5] sm:text-lg">
              Quality content, flexible schedules and a community that keeps you
              moving — all in one place.
            </p>

            <div
              ref={gridRef}
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
            >
              {features.map((f, i) => (
                <article
                  key={f.title}
                  style={{ transitionDelay: `${300 + i * 130}ms` }}
                  className={`group rounded-2xl border border-slate-200/70 bg-white p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#0043FE]/30 hover:shadow-xl hover:shadow-[#0043FE]/10 dark:border-[#1E3A8A]/35 dark:bg-[#0B0F19] dark:hover:border-[#1E3A8A] dark:hover:bg-[#102A56]/45 dark:hover:shadow-xl dark:hover:shadow-[#102A56]/60 sm:p-6 ${
                    gridIn
                      ? "scale-100 opacity-100 blur-0"
                      : "scale-75 opacity-0 blur-sm"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FF] text-[#0043FE] transition-colors duration-300 group-hover:bg-[#0043FE] group-hover:text-white dark:bg-[#102A56] dark:text-[#7FA4FF] dark:group-hover:bg-[#1E3A8A] dark:group-hover:text-white">
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        {icons[f.icon]}
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#102A56] dark:text-[#DCE7FF] sm:text-lg">
                        {f.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-[#9BB6F0]">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* شريط العدادات - بكامل العرض، مائل بشكل خفيف */}
      <div ref={statsRef} className="relative mt-16 lg:mt-20">
        {/* موجة علوية */}
        <svg
          className="block h-8 w-full text-[#102A56] sm:h-12"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,48 C240,8 480,8 720,40 C960,72 1200,72 1440,32 L1440,80 L0,80 Z"
          />
        </svg>
        <div className="relative -my-px overflow-hidden bg-[#102A56]">
          {/* تدرّج لوني متحرك */}
          <div className="nx-shine pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(0,67,254,0.45)_50%,transparent_70%)] bg-[length:250%_100%]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:py-10 lg:px-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`group flex items-center justify-center gap-3 transition-all duration-700 ease-out sm:gap-4 ${
                  i !== stats.length - 1 ? "lg:border-r lg:border-white/15" : ""
                } ${i % 2 === 0 ? "border-r border-white/15 lg:border-r" : ""} ${
                  statsIn
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0043FE] text-white shadow-lg shadow-[#0043FE]/40 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 sm:flex">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    {icons[s.icon]}
                  </svg>
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-['Tajawal',sans-serif] text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl">
                    <Counter
                      end={s.end}
                      suffix={s.suffix}
                      decimals={s.decimals}
                      start={statsIn}
                      isArabic={isArabic}
                    />
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#E6F0FF]/75 sm:text-sm">
                    {s.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* موجة سفلية */}
        <svg
          className="block h-8 w-full text-[#102A56] sm:h-12"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,40 C1200,8 960,8 720,40 C480,72 240,72 0,36 Z"
          />
        </svg>
      </div>

      {/* مسافة قبل القسم التالي */}
      <div className="h-16 lg:h-24" />

      <style>{`
        @keyframes nx-shine { 0% { background-position: 150% 0; } 100% { background-position: -150% 0; } }
        .nx-shine { animation: nx-shine 6s linear infinite; }
      `}</style>
    </section>
  );
}

export default WhyNexora;