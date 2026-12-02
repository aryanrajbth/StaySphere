/**
 * Small UI building blocks shared by the pages.
 */

/** Circular spinner shown while mock data "loads". */
export function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-forest-600">
      <span
        className="h-9 w-9 animate-spin rounded-full border-3 border-forest-200 border-t-forest-700"
        style={{ borderWidth: 3 }}
        role="status"
        aria-label={label}
      />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

/** Friendly empty state with an icon, title and description. */
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card mx-auto flex max-w-md flex-col items-center gap-3 px-8 py-14 text-center">
      {Icon && (
        <span className="rounded-full bg-forest-50 p-4 text-forest-500">
          <Icon size={30} />
        </span>
      )}
      <h3 className="font-display text-xl font-semibold text-forest-950">{title}</h3>
      {description && <p className="text-sm leading-relaxed text-forest-600">{description}</p>}
      {action}
    </div>
  );
}

/** Section heading with an optional "view all" link on the right. */
export function SectionHeader({ eyebrow, title, linkTo, linkLabel }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 font-display text-2xl font-semibold text-forest-950 sm:text-3xl">
          {title}
        </h2>
      </div>
      {linkTo && (
        <a
          href={linkTo}
          className="shrink-0 text-sm font-semibold text-forest-700 underline-offset-4 hover:underline"
        >
          {linkLabel}
        </a>
      )}
    </div>
  );
}
