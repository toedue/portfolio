import React, { useEffect, useState } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  PORTFOLIO_LINKS,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectIconType,
} from '../data/portfolio';
import { CornerBrackets } from './CornerBrackets';
import type { NavSection } from './Header';

interface SectionDrawerProps {
  section: NavSection;
  onClose: () => void;
  onSelectSection: (section: NavSection) => void;
}

function ProjectLinkIcon({ type }: { type: ProjectIconType }) {
  if (type === 'external') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M7 7h-2v14h14v-2H9.4l6.3-6.3-1.4-1.4L8 16.6V7zm11.6.6L15 5.4l2.6-2.6c.4-.4 1-.4 1.4 0l2.6 2.6c.4.4.4 1 0 1.4L16.6 11l-1.4-1.4z" />
      </svg>
    );
  }
  if (type === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }
  if (type === 'codeforces') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.672 21 0 20.328 0 19.5V9c0-.828.672-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5V19.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V4.5C9 3.672 9.672 3 10.5 3h3zm9 7.5c.828 0 1.5.672 1.5 1.5v9c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5v-9c0-.828.672-1.5 1.5-1.5h3z" />
      </svg>
    );
  }
  if (type === 'leetcode') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    );
  }
  return null;
}

export function SectionDrawer({
  section,
  onClose,
  onSelectSection,
}: SectionDrawerProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);
  const [contactName, setContactName] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [heartFilled, setHeartFilled] = useState(false);

  useEffect(() => {
    if (!section) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [section, onClose]);

  useEffect(() => {
    setContactError('');
    setContactSent(false);
  }, [section]);

  if (!section) return null;

  const selectedProject =
    PROJECTS.find((item) => item.id === selectedProjectId) ?? PROJECTS[0];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() && !contactMessage.trim()) {
      setContactError('Please fill in at least your name and message.');
      return;
    }
    setContactError('');
    setContactSent(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=Portfolio Contact&body=Name: ${encodeURIComponent(
      contactName
    )}%0A%0A${encodeURIComponent(contactMessage)}`;
  };

  const totalSkillsCount = SKILL_GROUPS.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${section} panel`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/92 backdrop-blur-[2px] p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#ffffff] p-2"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerBrackets
          bracketSize="lg"
          strokeClassName="border-[#0a0a0a]"
          className="bg-[#ffffff] p-6 sm:p-10"
        >
          {/* Panel header */}
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#e4e4e7]">
            <div className="flex items-center gap-3">
              <span className="font-display text-xs tracking-[0.24em] uppercase text-[#0a0a0a]">
                {section === 'menu' ? 'DIRECTORY' : section.toUpperCase()}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#0a0a0a] border border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#ffffff] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              CLOSE
            </button>
          </div>

          {/* Panel Body */}
          <div className="pt-7">
            {section === 'menu' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#71717a]">
                    Navigation
                  </p>
                  {(['projects', 'skills', 'profiles', 'contact', 'about'] as const).map(
                    (item, idx) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onSelectSection(item)}
                        className="group flex items-center justify-between py-2 border-b border-[#f4f4f5] text-left hover:border-[#0a0a0a] transition-colors cursor-pointer"
                      >
                        <span className="font-display text-sm tracking-[0.18em] uppercase text-[#0a0a0a]">
                          0{idx + 1}. {item}
                        </span>
                        <span className="text-xs text-[#71717a] group-hover:text-[#0a0a0a] transition-transform duration-150 group-hover:translate-x-0.5">
                          &gt;
                        </span>
                      </button>
                    )
                  )}
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#71717a] mb-3">
                      Direct Access
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectSection('projects')}
                      className="w-full flex items-center justify-between px-4 py-3 bg-[#0a0a0a] text-[#ffffff] text-xs tracking-[0.2em] uppercase hover:bg-[#262626] transition-colors cursor-pointer"
                    >
                      <span>View Projects</span>
                      <span>&gt;</span>
                    </button>
                  </div>

                  <div className="text-xs text-[#525252] leading-relaxed space-y-1">
                    <p className="font-medium text-[#0a0a0a] tracking-[0.12em] uppercase">
                      {CONTACT_EMAIL}
                    </p>
                    <p>Fullstack web platforms, AI study tools, ensemble ML pipelines, and competitive programming.</p>
                  </div>
                </div>
              </div>
            )}

            {section === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Project List */}
                <div className="md:col-span-5 flex flex-col divide-y divide-[#e4e4e7] border-t border-b border-[#e4e4e7]">
                  {PROJECTS.map((project, index) => {
                    const active = project.id === selectedProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className={`flex items-center justify-between gap-3 py-3.5 px-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0a0a0a] text-[#ffffff]'
                            : 'bg-[#ffffff] text-[#0a0a0a] hover:bg-[#f4f4f5]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold tracking-[0.12em] uppercase truncate">
                            {project.name}
                          </div>
                          <div
                            className={`text-[11px] tracking-[0.08em] mt-0.5 truncate ${
                              active ? 'text-[#d4d4d8]' : 'text-[#71717a]'
                            }`}
                          >
                            {project.tags.slice(0, 3).join(' · ')}
                          </div>
                        </div>
                        <span className="text-[11px] tabular-nums shrink-0 opacity-75">
                          0{index + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Project Details + Optional SRAHUB Live Preview */}
                <div className="md:col-span-7 flex flex-col justify-between border border-[#e4e4e7] p-5 gap-5">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] text-[#71717a]">
                      {selectedProject.tags.join(' · ')}
                    </p>
                    <h3 className="font-display text-sm sm:text-base tracking-[0.1em] uppercase text-[#0a0a0a] mt-2">
                      {selectedProject.name}
                    </h3>
                    <p className="text-sm text-[#404040] leading-relaxed mt-3">
                      {selectedProject.desc}
                    </p>

                    {selectedProject.screen && (
                      <a
                        href={selectedProject.screen}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mt-4 border border-[#e4e4e7] hover:border-[#0a0a0a] transition-colors overflow-hidden"
                      >
                        <div className="px-3 py-1.5 bg-[#fafafa] border-b border-[#e4e4e7] text-[11px] tracking-[0.06em] text-[#525252] truncate">
                          {selectedProject.screen.replace(/^https?:\/\//, '')}
                        </div>
                        <div className="relative w-full h-44 bg-[#ffffff] overflow-hidden">
                          <iframe
                            src={selectedProject.screen}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            title={`${selectedProject.name} preview`}
                            scrolling="no"
                            className="w-[200%] h-[200%] origin-top-left scale-50 border-0 pointer-events-none"
                          />
                        </div>
                      </a>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#e4e4e7] flex flex-wrap items-center gap-3">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] text-[#ffffff] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#262626] transition-colors whitespace-nowrap shrink-0"
                    >
                      <ProjectLinkIcon type={selectedProject.codeIcon} />
                      <span>{selectedProject.codeText}</span>
                    </a>

                    {selectedProject.demo && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#0a0a0a] hover:text-[#ffffff] transition-colors whitespace-nowrap shrink-0"
                      >
                        <ProjectLinkIcon type={selectedProject.demoIcon} />
                        <span>{selectedProject.demoText}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {section === 'skills' && (
              <div className="space-y-6">
                <p className="font-display text-xs tracking-[0.18em] uppercase text-[#0a0a0a]">
                  Languages and Tools
                </p>

                {SKILL_GROUPS.map((group, idx) => (
                  <div
                    key={group.id}
                    className={idx > 0 ? 'pt-5 border-t border-[#e4e4e7]' : ''}
                  >
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#71717a] mb-3.5">
                      0{idx + 1}. {group.title}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((skill) => (
                        <a
                          key={`${group.id}-${skill.label}`}
                          href={skill.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={skill.label}
                          className="group inline-flex items-center gap-2.5 px-3 py-2 bg-[#ffffff] border border-[#e4e4e7] text-xs font-medium text-[#262626] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#0a0a0a] hover:bg-[#fafafa] hover:text-[#0a0a0a] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                        >
                          <img
                            src={skill.icon}
                            alt={skill.label}
                            width={22}
                            height={22}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                            className="w-[22px] h-[22px] object-contain shrink-0 grayscale-[35%] opacity-85 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                          />
                          <span>{skill.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section === 'profiles' && (
              <div className="divide-y divide-[#e4e4e7] border-t border-b border-[#e4e4e7]">
                {PORTFOLIO_LINKS.map((item, idx) => (
                  <div
                    key={item.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="font-display text-xs sm:text-sm tracking-[0.12em] uppercase text-[#0a0a0a]">
                        0{idx + 1}. {item.name}
                      </div>
                      <div className="text-xs text-[#71717a] mt-1 truncate">
                        {item.display}
                      </div>
                    </div>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium tracking-[0.18em] uppercase text-[#0a0a0a] hover:underline whitespace-nowrap shrink-0"
                    >
                      Open &gt;
                    </a>
                  </div>
                ))}
              </div>
            )}

            {section === 'contact' && (
              <div className="space-y-5">
                <div className="space-y-2.5 pb-4 border-b border-[#e4e4e7]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-[#71717a]">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-xs font-medium tracking-[0.12em] text-[#0a0a0a] hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-[#71717a]">
                      Phone
                    </span>
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      className="text-xs font-medium tracking-[0.12em] text-[#0a0a0a] hover:underline tabular-nums"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </div>
                </div>

                {contactSent ? (
                  <div className="py-4 space-y-3">
                    <p className="font-display text-sm tracking-[0.16em] uppercase text-[#0a0a0a]">
                      Mail Client Opened
                    </p>
                    <p className="text-sm text-[#525252]">
                      Your message draft for {CONTACT_EMAIL} is ready to send.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setContactName('');
                        setContactMessage('');
                        setContactSent(false);
                      }}
                      className="mt-2 px-4 py-2 text-xs tracking-[0.18em] uppercase border border-[#0a0a0a] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#ffffff] transition-colors cursor-pointer"
                    >
                      Write Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <label className="block">
                      <span className="block text-[11px] tracking-[0.18em] uppercase text-[#525252] mb-1.5">
                        Your Name
                      </span>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => {
                          setContactName(e.target.value);
                          if (contactError) setContactError('');
                        }}
                        placeholder="Your Name"
                        className="w-full px-3.5 py-2.5 text-sm text-[#0a0a0a] bg-[#ffffff] border border-[#d4d4d8] focus:border-[#0a0a0a] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-[11px] tracking-[0.18em] uppercase text-[#525252] mb-1.5">
                        Message
                      </span>
                      <textarea
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => {
                          setContactMessage(e.target.value);
                          if (contactError) setContactError('');
                        }}
                        placeholder="Write your message..."
                        className="w-full px-3.5 py-2.5 text-sm text-[#0a0a0a] bg-[#ffffff] border border-[#d4d4d8] focus:border-[#0a0a0a] focus:outline-none resize-none"
                      />
                    </label>

                    {contactError && (
                      <p className="text-xs text-[#b91c1c]">{contactError}</p>
                    )}

                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#0a0a0a] text-[#ffffff] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#262626] transition-colors cursor-pointer"
                    >
                      Send Message &gt;
                    </button>
                  </form>
                )}
              </div>
            )}

            {section === 'about' && (
              <div className="space-y-5">
                <h2 className="font-display text-base sm:text-lg tracking-[0.12em] uppercase text-[#0a0a0a]">
                  Fullstack, Machine Learning & Algorithms
                </h2>
                <p className="text-sm text-[#404040] leading-relaxed">
                  Personal engineering portfolio featuring end-to-end web platforms built with Next.js, TypeScript, and the MERN stack, multi-model AI study tools, ensemble ML pipelines for financial inclusion, and curated Python solutions for Codeforces and LeetCode.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#e4e4e7] tabular-nums">
                  <div>
                    <div className="font-display text-lg text-[#0a0a0a]">
                      0{PROJECTS.length}
                    </div>
                    <div className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mt-1">
                      Projects
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg text-[#0a0a0a]">
                      {totalSkillsCount}
                    </div>
                    <div className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mt-1">
                      Technologies
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg text-[#0a0a0a]">
                      0{SKILL_GROUPS.length}
                    </div>
                    <div className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mt-1">
                      Skill Tracks
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#e4e4e7] flex items-center justify-between text-xs text-[#525252]">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-[#0a0a0a] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={() => setHeartFilled((prev) => !prev)}
                    aria-label="Toggle appreciation heart"
                    className="px-2 py-1 text-sm text-[#0a0a0a] hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    {heartFilled ? '❤️' : '♥'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </CornerBrackets>
      </div>
    </div>
  );
}
