import React from 'react';
import { Link } from 'react-router-dom';

interface AppHeaderProps {
  backTo?: string;
  backLabel?: string;
  title?: string;
  subtitle?: string;
  heading?: boolean;
  rightSlot?: React.ReactNode;
}

export function AppHeader({
  backTo,
  backLabel = 'Back',
  title = '112 India',
  subtitle = 'आपातकालीन सेवा',
  heading = false,
  rightSlot,
}: AppHeaderProps) {
  return (
    <header className="min-h-[56px] px-gutter-md py-gutter-sm bg-surface-container-lowest border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">
      <div className="flex items-center gap-gutter-sm min-w-0">
        {backTo ? (
          <Link
            to={backTo}
            aria-label={backLabel}
            className="min-h-[48px] min-w-[48px] -ml-gutter-xs rounded border border-outline bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
          </Link>
        ) : (
          <span className="material-symbols-outlined text-headline-md text-on-surface shrink-0" aria-hidden="true">
            shield
          </span>
        )}
        <div className="flex flex-col min-w-0">
          {heading ? (
            <h1 className="font-headline text-title-md text-on-surface">{title}</h1>
          ) : (
            <span className="font-headline text-title-md text-on-surface">{title}</span>
          )}
          {subtitle && (
            <span lang="hi" className="font-body text-label-sm text-on-surface-variant">
              {subtitle}
            </span>
          )}
        </div>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </header>
  );
}
