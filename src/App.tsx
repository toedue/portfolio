import React, { useState } from 'react';
import { BackgroundReveal } from './components/BackgroundReveal';
import { CornerBrackets } from './components/CornerBrackets';
import { Header, type NavSection } from './components/Header';
import { SectionDrawer } from './components/SectionDrawer';
import { CodeSymbol } from './components/CodeSymbol';
import { CONTACT_EMAIL } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>(null);

  return (
    <div className="relative min-h-screen w-full bg-[#ffffff] text-[#0a0a0a] flex flex-col justify-between overflow-x-hidden">
      {/* Interactive Spotlight Image Reveal & Grid Background */}
      <BackgroundReveal />

      {/* Top Header & Navigation */}
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      {/* Main Architectural Stage — Pure #ffffff Canvas */}
      <main className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 lg:pb-14 flex flex-col justify-between gap-16">
        {/* Upper / Mid-Left Zone: Framed Main Headline + Adjacent Pixel Mosaic + CTA */}
        <section
          aria-label="Hero typography"
          className="flex flex-col items-start max-w-[420px] sm:max-w-[500px] lg:max-w-[560px]"
        >
          {/* Quiet unboxed portfolio discipline line */}
          <p className="text-[11px] sm:text-[12px] font-medium tracking-[0.06em] leading-relaxed text-[#525252] mb-3.5 px-2 py-1 -mx-1.5 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#0a0a0a] hover:text-[#ffffff] cursor-default">
            Software Engineer · Fullstack Developer · AI &amp; Machine Learning · DSA Competitive Programmer · ASTU Bootcamp Organizer &amp; Mentor
          </p>

          {/* Main Headline framed by delicate L-shaped corner brackets with adjacent custom pixel-checkerboard mosaic */}
          <CornerBrackets
            bracketSize="md"
            strokeClassName="border-[#0a0a0a]"
            className="px-5 py-4 sm:px-7 sm:py-5 lg:px-8 lg:py-6"
          >
            <div className="flex items-center">
              <h1 className="font-geometric font-bold uppercase text-[#0a0a0a] text-[2rem] sm:text-[2.95rem] lg:text-[3.65rem] leading-[0.94] tracking-[0.06em] text-balance">
                <span className="block">SOFTWARE</span>
                <span className="block mt-1 sm:mt-1.5">DEVELOPER</span>
              </h1>
            </div>
          </CornerBrackets>

          {/* Main Interactive Call-to-Action Button with top-right arrow icon (>) */}
          <div className="mt-6 sm:mt-7">
            <button
              type="button"
              onClick={() => setActiveSection('projects')}
              className="group relative min-w-[196px] sm:min-w-[220px] h-[48px] sm:h-[52px] bg-[#0a0a0a] text-[#ffffff] hover:bg-[#1f1f1f] active:scale-[0.99] transition-all duration-150 flex items-center justify-start px-5 sm:px-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-4 whitespace-nowrap shrink-0"
            >
              <span className="font-display text-[10px] sm:text-[11px] tracking-[0.24em] uppercase">
                VIEW PROJECTS
              </span>

              {/* Top-right arrow icon (>) */}
              <span
                aria-hidden="true"
                className="absolute top-2 right-3 flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 2L8.5 6L3.5 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </span>
            </button>
          </div>
        </section>

        {/* Lower Stage Row: Quiet Bottom-Left Links + Lower-Right Framed Feature Block */}
        <section
          aria-label="Portfolio highlights"
          className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-10 mt-auto"
        >
          {/* Minimal bottom-left social icons */}
          <div className="flex flex-col gap-2">
            <div className="socials-container">
              <a
                href="https://www.linkedin.com/in/toedue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="social-link linkedin"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="https://github.com/toedue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="social-link github"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                title={CONTACT_EMAIL}
                className="social-link email"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>

              <a
                href="https://t.me/toedue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className="social-link telegram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Lower-Right Framed Feature Block inside four-corner bracket box */}
          <div className="w-full sm:w-auto sm:max-w-[460px] lg:max-w-[500px]">
            <CornerBrackets
              bracketSize="md"
              strokeClassName="border-[#0a0a0a]"
              className="bg-transparent"
            >
              <button
                type="button"
                onClick={() => setActiveSection('about')}
                className="group w-full p-5 sm:p-6 flex items-start gap-4 sm:gap-5 text-left transition-colors duration-150 hover:bg-white/40 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-4"
              >
                <CodeSymbol className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105" />

                <p className="min-w-0 text-[12px] sm:text-[12.5px] leading-[1.6] text-[#262626] px-2.5 py-2 -mx-2.5 -my-2 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#0a0a0a] group-hover:text-[#ffffff] hover:bg-[#0a0a0a] hover:text-[#ffffff]">
                  Fourth year Computer Science and Engineering student at Adama Science and Technology University (ASTU), Ethiopia. I&apos;m a Full-Stack Developer and UI/UX Designer focused on building functional, user-centered digital products. I work across the development process, from designing intuitive user experiences to developing and deploying end-to-end web applications. I also work with AI and Machine Learning using real-world datasets and projects on platforms like Kaggle and Zindi. Beyond building, I organize and mentor students through the ASTUMSJ Summer Bootcamp, sharing knowledge and contributing to the developer community.
                </p>
              </button>
            </CornerBrackets>
          </div>
        </section>
      </main>

      {/* Interactive Minimalist Corner-Bracketed Drawer for Projects, Skills, Profiles, Contact & About */}
      <SectionDrawer
        section={activeSection}
        onClose={() => setActiveSection(null)}
        onSelectSection={setActiveSection}
      />
    </div>
  );
}
