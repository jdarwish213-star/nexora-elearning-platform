import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/my-learning", label: "My Learning" },
  { to: "/privacy-policy", label: "Privacy Policy" },
];

const YouTubeIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

const InstagramIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4a22.5 22.5 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V22h3.2Z" />
  </svg>
);

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: YouTubeIcon,
    hoverClass:
      "hover:border-[#0043FE] hover:bg-[#0043FE] hover:text-white",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: InstagramIcon,
    hoverClass:
      "hover:border-[#0043FE] hover:bg-[#0043FE] hover:text-white",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FacebookIcon,
    hoverClass:
      "hover:border-[#0043FE] hover:bg-[#0043FE] hover:text-white",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-[#102A56] text-white transition-colors duration-300 dark:bg-[#060913]">
      <style>{`
        @keyframes nx-shine {
          0% {
            background-position: 150% 0;
          }
          100% {
            background-position: -150% 0;
          }
        }

        .nx-shine {
          animation: nx-shine 6s linear infinite;
        }

        @keyframes nx-social-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        .nx-social-btn {
          animation: nx-social-float 3.2s ease-in-out infinite;
        }

        .nx-social-btn:hover {
          animation: none;
          transform: translateY(-4px) scale(1.06);
        }

        @media (prefers-reduced-motion: reduce) {
          .nx-shine,
          .nx-social-btn,
          .nx-social-btn:hover {
            animation: none;
            transform: none;
          }
        }
      `}</style>

      {/* Animated Blue Wave/Shine & Dot Pattern Matching Stats Bar */}
      <div
        className="nx-shine pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(0,67,254,0.45)_50%,transparent_70%)] bg-[length:250%_100%]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column - Transparent Logo */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center bg-transparent focus:outline-none"
            >
              <img
                src={logo}
                alt="Nexora"
                className="h-11 w-auto bg-transparent object-contain brightness-0 invert sm:h-12"
              />
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#E6F0FF]/85">
              Empowering learners worldwide with practical, industry-aligned
              courses and certificates from leading universities and global tech
              leaders.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#93B4FF]">
              Explore
            </h2>

            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#93B4FF]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#386BFF] transition-all duration-300 group-hover:w-3 group-hover:bg-white" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Animated Social Icons */}
          <div className="md:col-span-3 md:justify-self-end">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#93B4FF]">
              Follow Us
            </h2>

            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map((social, index) => {
                const IconComponent = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    style={{ animationDelay: `${index * 0.25}s` }}
                    className={`nx-social-btn grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-sm backdrop-blur-xs transition-all duration-300 ${social.hoverClass}`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-center text-xs text-[#E6F0FF]/75 sm:flex-row sm:text-left">
          <p>© {currentYear} Nexora. All rights reserved.</p>
          <p>Learn. Grow. Succeed.</p>
        </div>
      </div>
    </footer>
  );
}