import { Link } from 'react-router-dom';

export function QuickActions() {
  return (
    <nav aria-label="Quick actions" className="w-full grid grid-cols-3 gap-gutter-xs">
      <Link
        to="/trackme"
        className="min-h-[48px] px-gutter-xs py-gutter-xs rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs text-center hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
          share_location
        </span>
        <span className="font-headline text-body-md leading-tight">TrackMe</span>
      </Link>

      <Link
        to="/chat"
        className="min-h-[48px] px-gutter-xs py-gutter-xs rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs text-center hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
          chat
        </span>
        <span className="font-headline text-body-md leading-tight">
          Chat us · <span lang="hi">चैट करें</span>
        </span>
      </Link>

      <Link
        to="/services"
        className="min-h-[48px] px-gutter-xs py-gutter-xs rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs text-center hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
          emergency
        </span>
        <span className="font-headline text-body-md leading-tight">
          Other services · <span lang="hi">अन्य सेवाएं</span>
        </span>
      </Link>
    </nav>
  );
}
