import { ArrowUpRight, RefreshCw } from "lucide-react";
import { LeetcodeIcon } from "./BrandIcons";
import { Reveal } from "./Section";

const R = 54;
const C = 2 * Math.PI * R;

// Muted, accessible difficulty colours (work on white and black).
const TIERS = [
  { key: "easy", label: "Easy", color: "#34a37b" },
  { key: "medium", label: "Medium", color: "#d9962b" },
  { key: "hard", label: "Hard", color: "#d1495b" },
];

export default function LeetCodeStats({
  stats,
  badges = [],
  activeBadge,
  profileUrl,
  status,
  updatedAt,
  onRefresh,
}) {
  const total = stats.easy + stats.medium + stats.hard;
  const gap = 4; // visual gap between ring segments, in px of circumference
  let offset = 0;

  const segments = TIERS.map((t) => {
    const len = (stats[t.key] / total) * C;
    const seg = { ...t, dash: Math.max(len - gap, 0), offset };
    offset += len;
    return seg;
  });

  return (
    <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-2.5 text-lg font-semibold text-fg">
          <LeetcodeIcon size={20} />
          LeetCode
        </h3>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-opacity hover:opacity-70"
        >
          View profile
          <ArrowUpRight size={15} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <div className="-mt-4 mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-xs text-muted" aria-live="polite">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              status === "live" ? "bg-emerald-500" : status === "error" ? "bg-amber-500" : "bg-muted"
            }`}
          />
          {status === "live" && updatedAt
            ? `Live · updated ${new Date(updatedAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}`
            : status === "error"
              ? "Live stats unavailable · showing last known values"
              : "Fetching live LeetCode stats…"}
        </p>
        <button
          type="button"
          onClick={onRefresh}
          disabled={status === "loading"}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-subtle disabled:cursor-wait disabled:opacity-60"
        >
          <RefreshCw
            size={13}
            aria-hidden="true"
            className={status === "loading" ? "animate-spin" : ""}
          />
          {status === "loading" ? "Updating" : "Refresh"}
        </button>
      </div>

      <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
        <div className="relative mx-auto h-44 w-44 sm:h-52 sm:w-52">
          <svg
            viewBox="0 0 128 128"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label={`${stats.solved} problems solved: ${stats.easy} easy, ${stats.medium} medium, ${stats.hard} hard`}
          >
            <circle cx="64" cy="64" r={R} fill="none" stroke="var(--line)" strokeWidth="9" />
            {segments.map((s) => (
              <circle
                key={s.key}
                cx="64"
                cy="64"
                r={R}
                fill="none"
                stroke={s.color}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={`${s.dash} ${C}`}
                strokeDashoffset={-s.offset - gap / 2}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
              {stats.solved}
            </span>
            <span className="text-xs text-muted">solved</span>
          </div>
        </div>

        <div>
          <ul className="space-y-4">
            {segments.map((s) => (
              <li key={s.key}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-fg">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ background: s.color }}
                    />
                    {s.label}
                  </span>
                  <span className="tabular-nums text-muted">{stats[s.key]}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-subtle" aria-hidden="true">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(stats[s.key] / total) * 100}%`, background: s.color }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            <div className="flex flex-col-reverse bg-surface p-4">
              <dt className="mt-0.5 text-xs text-muted">Peak contest rating</dt>
              <dd className="text-2xl font-semibold tracking-tight text-fg">{stats.peakRating}</dd>
            </div>
            <div className="flex flex-col-reverse bg-surface p-4">
              <dt className="mt-0.5 text-xs text-muted">Current contest rating</dt>
              <dd className="text-2xl font-semibold tracking-tight text-fg">
                {stats.currentRating}
              </dd>
            </div>
            <div className="flex flex-col-reverse bg-surface p-4">
              <dt className="mt-0.5 text-xs text-muted">Accepted submissions</dt>
              <dd className="text-2xl font-semibold tracking-tight text-fg">
                {stats.acceptedSubmissions}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h4 className="text-sm font-semibold text-fg">LeetCode badges</h4>
          <span className="text-xs text-muted">{badges.length} earned</span>
        </div>
        {badges.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {badges.map((badge) => {
              const isActive = activeBadge?.displayName === badge.displayName;
              const badgeDate = badge.creationDate
                ? new Date(badge.creationDate)
                : null;

              return (
                <li
                  key={badge.id}
                  className="relative flex min-h-36 flex-col items-center justify-center rounded-xl border border-line bg-bg px-3 py-4 text-center"
                >
                  {isActive && (
                    <span className="absolute right-2 top-2 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                      Active
                    </span>
                  )}
                  <img
                    src={badge.icon}
                    alt=""
                    aria-hidden="true"
                    width="64"
                    height="64"
                    loading="lazy"
                    decoding="async"
                    className="mb-2 h-14 w-14 object-contain"
                  />
                  <span className="text-xs font-medium leading-snug text-fg">
                    {badge.displayName}
                  </span>
                  {badgeDate && Number.isFinite(badgeDate.getTime()) && (
                    <time
                      dateTime={badge.creationDate}
                      className="mt-1.5 text-[10px] text-muted"
                    >
                      {badgeDate.toLocaleDateString([], {
                        month: "short",
                        year: "numeric",
                      })}
                    </time>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="rounded-xl border border-line bg-bg px-4 py-5 text-sm text-muted">
            No LeetCode badges were returned for this profile.
          </p>
        )}
      </div>
    </Reveal>
  );
}
