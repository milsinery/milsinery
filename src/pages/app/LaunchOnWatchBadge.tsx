const PROOF_HREF =
  'https://launchonwatch.com/apps/pulse-tasks-notes#proof-9z50-a99n-7jkm-cvp5';
// Auto light/dark, compact size: closest to the old corner mark's weight.
const BADGE_SRC =
  'https://launchonwatch.com/badge/pulse-tasks-notes.svg?theme=auto&size=compact';

type LaunchOnWatchBadgeProps = { className?: string; linked?: boolean };

const LaunchOnWatchBadge = ({ className, linked = true }: LaunchOnWatchBadgeProps) => {
  const classNames = ['appPage__shelf', className].filter(Boolean).join(' ');
  const mark = (
    <img
      className="appPage__shelf-mark"
      src={BADGE_SRC}
      alt="Pulse on Launch on Watch"
      width={200}
      height={40}
      loading="lazy"
    />
  );

  if (!linked) {
    return (
      <span className={classNames} title="Pulse on Launch on Watch">
        {mark}
      </span>
    );
  }

  return (
    <a className={classNames} href={PROOF_HREF} title="Pulse on Launch on Watch">
      {mark}
    </a>
  );
};

export default LaunchOnWatchBadge;
