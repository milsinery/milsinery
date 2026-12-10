const PROOF_HREF =
  'https://launchonwatch.com/apps/pulse-tasks-notes#proof-9z50-a99n-7jkm-cvp5';

// Option A: two lines, "Featured on" over "Launch on Watch" (like the old mark's layout).
// Option B: one line, "Launch on Watch", underlined like the site's text links.
// To preview the other option, change this constant and rebuild.
const VARIANT = 'A' as 'A' | 'B';

type LaunchOnWatchBadgeProps = { className?: string };

const LaunchOnWatchBadge = ({ className }: LaunchOnWatchBadgeProps) => {
  const classNames = ['appPage__shelf', `appPage__shelf--${VARIANT.toLowerCase()}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <a className={classNames} href={PROOF_HREF} title="Pulse on Launch on Watch">
      {VARIANT === 'A' ? (
        <>
          <span className="appPage__shelf-eyebrow">Featured on</span>
          <span className="appPage__shelf-name">Launch on Watch</span>
        </>
      ) : (
        <span className="appPage__shelf-name">Launch on Watch</span>
      )}
    </a>
  );
};

export default LaunchOnWatchBadge;
