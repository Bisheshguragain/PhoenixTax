"use client";

/**
 * TopBar — Gold background, contact info + full-colour branded social icons
 * - Gold background (#c9a84c) on all devices
 * - Facebook blue, Instagram gradient, TikTok multicolour icons
 * - Separator between email and phone hidden on mobile
 */

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#1877F2"/>
    <path d="M21.5 16H18v12h-4V16h-2.5v-4H14v-2.5C14 7.36 15.36 6 17.5 6H22v4h-3c-.55 0-1 .45-1 1V12h4l-.5 4z" fill="white"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="ig-grad1" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497"/>
        <stop offset="5%" stopColor="#fdf497"/>
        <stop offset="45%" stopColor="#fd5949"/>
        <stop offset="60%" stopColor="#d6249f"/>
        <stop offset="90%" stopColor="#285AEB"/>
      </radialGradient>
    </defs>
    <rect width="32" height="32" rx="8" fill="url(#ig-grad1)"/>
    <rect x="6" y="6" width="20" height="20" rx="5" fill="none" stroke="white" strokeWidth="2"/>
    <circle cx="16" cy="16" r="5" fill="none" stroke="white" strokeWidth="2"/>
    <circle cx="22" cy="10" r="1.5" fill="white"/>
  </svg>
);

const TikTokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#010101"/>
    <path d="M21.5 7h-2.8a5.2 5.2 0 0 1-1 2.8 5.2 5.2 0 0 1-2.8 1.4v2.8c.9-.1 1.8-.4 2.6-.9v6.4a4.5 4.5 0 1 1-3.2-4.3V12a7.3 7.3 0 1 0 5.2 7v-8.7A8.5 8.5 0 0 0 24 11.5V8.8A5.5 5.5 0 0 1 21.5 7z" fill="#EE1D52"/>
    <path d="M20.5 6h-2.8a5.2 5.2 0 0 1-1 2.8 5.2 5.2 0 0 1-2.8 1.4v2.8c.9-.1 1.8-.4 2.6-.9v6.4a4.5 4.5 0 1 1-3.2-4.3V11a7.3 7.3 0 1 0 5.2 7V9.3A8.5 8.5 0 0 0 23 10.5V7.8A5.5 5.5 0 0 1 20.5 6z" fill="white"/>
    <path d="M19.5 6h-2.8a5.2 5.2 0 0 1-1 2.8 5.2 5.2 0 0 1-2.8 1.4v2.8c.9-.1 1.8-.4 2.6-.9v6.4a4.5 4.5 0 1 1-3.2-4.3V10a7.3 7.3 0 1 0 5.2 7V8.3A8.5 8.5 0 0 0 22 9.5V6.8A5.5 5.5 0 0 1 19.5 6z" fill="#69C9D0"/>
  </svg>
);

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/p/Viorica-Gabriela-Sferlea-100090446348957/",
    label: "Facebook",
    icon: <FacebookIcon />,
  },
  {
    href: "https://www.instagram.com/gabrielasferlea?igsh=MXdnNWdlNGMzeW81bA==",
    label: "Instagram",
    icon: <InstagramIcon />,
  },
  {
    href: "https://www.tiktok.com/@gabriela.sferlea?_r=1&_t=ZN-94sHOlQrST9",
    label: "TikTok",
    icon: <TikTokIcon />,
  },
];

export default function TopBar() {
  return (
    <>
      <style>{`
        .topbar-separator { display: inline; }
        @media (max-width: 640px) {
          .topbar-separator { display: none; }
          .topbar-inner { flex-wrap: wrap; gap: 0.4rem !important; }
          .topbar-contact { gap: 0.4rem !important; }
        }
        .social-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(26,26,46,0.1);
          transition: transform 0.18s ease, background 0.18s ease;
        }
        .social-icon-btn:hover {
          transform: translateY(-2px) scale(1.08);
          background: rgba(26,26,46,0.18);
        }
      `}</style>
      <div style={{ borderBottom: "1px solid #a8872a", backgroundColor: "#c9a84c" }}>
        <div className="container">
          <div
            className="topbar-inner flex items-center justify-between py-2 text-sm"
            style={{ gap: "0.5rem" }}
          >
            {/* Left: Contact info */}
            <div className="topbar-contact flex flex-wrap items-center" style={{ gap: "0.75rem" }}>
              <a
                href="mailto:info@phoenixtaxaccountancy.co.uk"
                className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
                style={{ color: "#1a1a2e", textDecoration: "none", fontWeight: "700", fontSize: "0.8rem" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                info@phoenixtaxaccountancy.co.uk
              </a>
              <span className="topbar-separator" style={{ color: "rgba(26,26,46,0.35)" }}>|</span>
              <a
                href="tel:+447518075357"
                className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
                style={{ color: "#1a1a2e", textDecoration: "none", fontWeight: "700", fontSize: "0.8rem" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/>
                </svg>
                0751 807 5357
              </a>
            </div>

            {/* Right: Colourful social icons */}
            <div className="flex items-center" style={{ gap: "0.5rem" }}>
              {SOCIAL_LINKS.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="social-icon-btn"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
