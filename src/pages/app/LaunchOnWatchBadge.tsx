const PROOF_HREF =
  'https://launchonwatch.com/apps/pulse-tasks-notes#proof-9z50-a99n-7jkm-cvp5';

// Monochrome two-line text link in the site font: "Featured on" over
// "Launch on Watch" (like the old NativeShelf mark's layout).
const LaunchOnWatchBadge = ({ className }: { className?: string }) => {
  const classNames = ['appPage__shelf', className].filter(Boolean).join(' ');

  return (
    <a className={classNames} href={PROOF_HREF} title="Pulse on Launch on Watch">
      <span className="appPage__shelf-eyebrow">Featured on</span>
      <span className="appPage__shelf-name">Launch on Watch</span>
    </a>
  );
};

export default LaunchOnWatchBadge;
