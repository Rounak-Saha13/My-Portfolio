const links = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1080px] items-center justify-between px-7 py-4">
        <a
          href="#"
          aria-label="rounak.dev home"
          className="group flex items-center gap-2.5 font-display text-[1.05rem] font-bold"
        >
          <span className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
            <svg
              viewBox="0 0 32 32"
              className="h-8 w-8 shrink-0 drop-shadow-[0_0_10px_rgba(168,85,247,0.45)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="logo-fill" x1="4" y1="2" x2="28" y2="30">
                  <stop offset="0" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#D946EF" />
                </linearGradient>
                <linearGradient id="logo-edge" x1="4" y1="2" x2="28" y2="30">
                  <stop offset="0" stopColor="#22D3EE" />
                  <stop offset="1" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>

              {/* hexagon badge */}
              <path
                d="M16 1.5 28.5 8.75v14.5L16 30.5 3.5 23.25V8.75Z"
                fill="url(#logo-fill)"
                stroke="url(#logo-edge)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* R monogram */}
              <path
                d="M12 22.5v-13h5a3.6 3.6 0 0 1 0 7.2h-5m5 0 2.6 3.6"
                fill="none"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* orange dot, matches the "." in rounak.dev */}
              <circle cx="22" cy="22.2" r="1.8" fill="#FB923C" />
            </svg>
          </span>
          <span>
            rounak<span className="text-orange">.</span>dev
          </span>
        </a>
        <ul className="hidden gap-7 sm:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-medium text-muted transition-colors hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}