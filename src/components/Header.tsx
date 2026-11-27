import React from 'react';

export type NavSection =
  | 'projects'
  | 'skills'
  | 'profiles'
  | 'contact'
  | 'about'
  | 'menu'
  | null;

interface HeaderProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
}

const NAV_ITEMS: { id: Exclude<NavSection, null | 'menu'>; label: string }[] = [
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'profiles', label: 'PROFILES' },
  { id: 'contact', label: 'CONTACT' },
  { id: 'about', label: 'ABOUT' },
];

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  return (
    <header className="relative z-10 w-full bg-transparent px-6 sm:px-10 lg:px-14 h-20 lg:h-24 flex items-center justify-between gap-8 shrink-0">
      {/* Zone 1: High-tech futuristic logotype (top left) */}
      <button
        type="button"
        onClick={() => onSelectSection(null)}
        aria-label="Abdulkadir Abdo home"
        className="group flex items-center text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span
          className="font-display text-[15px] sm:text-[17px] tracking-[0.26em] text-[#0a0a0a] leading-none"
        >
          Abdulkadir Abdo
        </span>
      </button>

      {/* Zone 2 & 3: Navigation links + subtle vertical separator + minimal top-right icon */}
      <div className="flex items-center gap-5 lg:gap-7 shrink-0">
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onSelectSection(isActive ? null : item.id)
                }
                className={`relative py-2 text-[11px] lg:text-[12px] font-medium tracking-[0.2em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-4 ${
                  isActive
                    ? 'text-[#0a0a0a]'
                    : 'text-[#666666] hover:text-[#0a0a0a]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#0a0a0a] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Subtle vertical separator */}
        <span
          aria-hidden="true"
          className="hidden md:block h-5 w-px bg-[#d4d4d8] shrink-0"
        />

        {/* Minimal geometric icon in top right (inspired by octagonal reference mark) */}
        <button
          type="button"
          onClick={() =>
            onSelectSection(activeSection === 'menu' ? null : 'menu')
          }
          aria-label={activeSection === 'menu' ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={activeSection === 'menu'}
          className={`w-10 h-10 flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-2 ${
            activeSection === 'menu'
              ? 'bg-[#0a0a0a] text-[#ffffff]'
              : 'text-[#0a0a0a] hover:bg-[#f4f4f5]'
          }`}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M6.5 2.5H17.5L21.5 6.5V17.5L17.5 21.5H6.5L2.5 17.5V6.5L6.5 2.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {activeSection === 'menu' ? (
              <>
                <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="1.5" />
                <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="1.5" />
              </>
            ) : (
              <>
                <line x1="8" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.4" />
                <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="1.4" />
                <line x1="8" y1="15" x2="13.5" y2="15" stroke="currentColor" strokeWidth="1.4" />
              </>
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
