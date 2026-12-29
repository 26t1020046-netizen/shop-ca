interface BrandLogoProps {
  variant?: 'default' | 'footer' | 'compact';
}

export function BrandLogo({ variant = 'default' }: BrandLogoProps) {
  if (variant === 'footer') {
    return (
      <div className="flex items-center gap-gutter-sm">
        <svg
          className="w-9 h-9 shrink-0"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M22 24C26 17 34 14 42 15C44 20 44 28 42 33C34 34 26 31 22 24Z" fill="#087EBA" />
          <path d="M25 24C29 19 35 17 41 18C42 22 42 26 41 30C35 31 29 29 25 24Z" fill="#14B8A6" />
          <path d="M29 24C32 21 37 20 41 21C41.5 23 41.5 25 41 27C37 28 32 27 29 24Z" fill="#FB923C" />
          <ellipse cx="15" cy="24" rx="10" ry="6" fill="#FFFFFF" />
          <circle cx="9.5" cy="22.5" r="1.5" fill="#12304A" />
        </svg>
        <span className="font-headline text-title-lg text-pure-white tracking-tight">GUPPY WORLD</span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-gutter-xs">
        <svg
          className="w-8 h-8 shrink-0"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M22 24C26 17 34 14 42 15C44 20 44 28 42 33C34 34 26 31 22 24Z" fill="#087EBA" />
          <path d="M25 24C29 19 35 17 41 18C42 22 42 26 41 30C35 31 29 29 25 24Z" fill="#14B8A6" />
          <path d="M29 24C32 21 37 20 41 21C41.5 23 41.5 25 41 27C37 28 32 27 29 24Z" fill="#FB923C" />
          <ellipse cx="15" cy="24" rx="10" ry="6" fill="#12304A" />
          <circle cx="9.5" cy="22.5" r="1.5" fill="#FFFFFF" />
        </svg>
        <span className="font-headline text-title-md text-deep-navy tracking-tight leading-none">GUPPY WORLD</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <svg
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M22 24C26 17 34 14 42 15C44 20 44 28 42 33C34 34 26 31 22 24Z" fill="#087EBA" />
        <path d="M25 24C29 19 35 17 41 18C42 22 42 26 41 30C35 31 29 29 25 24Z" fill="#14B8A6" />
        <path d="M29 24C32 21 37 20 41 21C41.5 23 41.5 25 41 27C37 28 32 27 29 24Z" fill="#FB923C" />
        <ellipse cx="15" cy="24" rx="10" ry="6" fill="#12304A" />
        <path d="M12 18C14 14 19 13 22 17" fill="#14B8A6" />
        <circle cx="9.5" cy="22.5" r="1.5" fill="#FFFFFF" />
      </svg>
      <div className="flex flex-col">
        <span className="font-headline text-title-md sm:text-title-lg text-deep-navy tracking-tight leading-none">
          GUPPY WORLD
        </span>
        <span className="font-label text-[10px] sm:text-label-sm text-light-secondary leading-tight mt-0.5">
          THE WORLD OF GUPPY FISH
        </span>
      </div>
    </div>
  );
}
