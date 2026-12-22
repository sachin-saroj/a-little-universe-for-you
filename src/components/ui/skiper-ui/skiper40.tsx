import React from 'react';
import { cn } from '@/lib/utils';

type SkiperLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: React.ReactNode;
  href: string;
  className?: string;
};

/**
 * Skiper 40 Animated Link — adapted cleanly from `@skiper-ui/skiper40` for Vite + React.
 * Inspired by https://cursor.com/?from=home
 *
 * License & Attribution:
 * - Free to use and modify in personal and commercial projects.
 * - Attribution to Skiper UI (https://skiper-ui.com, author: @gurvinder-singh02).
 */
const Skiper40 = () => {
  return (
    <section className="h-full snap-y snap-mandatory overflow-y-scroll">
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-5">
        <Link001 href="https://skiper-ui.com">skiper-ui.com</Link001>
        <Link002 href="#scene-card">Birthday Card</Link002>
        <Link003 href="#scene-letter">The Letter</Link003>
        <Link004 href="#scene-garden">The Garden</Link004>
        <Link005 href="#scene-diary">The Album</Link005>
      </div>
    </section>
  );
};

const LinkArrowIcon = ({ className }: { className?: string }) => (
  <svg
    className={cn(
      'ml-[0.35em] size-[0.6em] shrink-0 transition-all duration-300 motion-reduce:transition-none',
      className,
    )}
    fill="none"
    viewBox="0 0 10 10"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Link000 = ({ children, href, className, ...props }: SkiperLinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        'group relative inline-flex items-center',
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        'before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none',
        'hover:before:origin-left hover:before:scale-x-100 focus-visible:before:origin-left focus-visible:before:scale-x-100',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
};

const Link001 = ({ children, href, className, target = '_blank', rel, ...props }: SkiperLinkProps) => {
  const safeRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;
  return (
    <a
      href={href}
      target={target}
      rel={safeRel}
      className={cn(
        'group relative inline-flex items-center',
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        'before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none',
        'hover:before:origin-left hover:before:scale-x-100 focus-visible:before:origin-left focus-visible:before:scale-x-100',
        className,
      )}
      {...props}
    >
      {children}
      <LinkArrowIcon className="translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
    </a>
  );
};

const Link002 = ({ children, href, className, ...props }: SkiperLinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        'group relative inline-flex items-center',
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        'before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none',
        'hover:before:origin-right hover:before:scale-x-100 focus-visible:before:origin-right focus-visible:before:scale-x-100',
        className,
      )}
      {...props}
    >
      {children}
      <LinkArrowIcon className="translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
    </a>
  );
};

const Link003 = ({ children, href, className, ...props }: SkiperLinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        'group relative inline-flex items-center',
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        'before:origin-center before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none',
        'hover:before:scale-x-100 focus-visible:before:scale-x-100',
        className,
      )}
      {...props}
    >
      {children}
      <LinkArrowIcon className="translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
    </a>
  );
};

const Link004 = ({ children, href, className, ...props }: SkiperLinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        'group relative inline-flex items-center px-2',
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:z-0 before:h-0 before:w-full before:bg-current before:opacity-15 before:content-['']",
        'before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none',
        'hover:before:h-full focus-visible:before:h-full',
        className,
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <LinkArrowIcon className="relative z-10 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:rotate-45 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
    </a>
  );
};

const Link005 = ({ children, href, className, ...props }: SkiperLinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        'group relative inline-flex items-center px-2',
        "before:pointer-events-none before:absolute before:top-0 before:left-0 before:z-0 before:h-full before:w-full before:bg-current before:opacity-15 before:content-['']",
        'before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none',
        'hover:before:scale-x-100 focus-visible:before:scale-x-100',
        className,
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <LinkArrowIcon className="relative z-10 -translate-x-1 rotate-45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
    </a>
  );
};

export { Link000, Link001, Link002, Link003, Link004, Link005, Skiper40 };
