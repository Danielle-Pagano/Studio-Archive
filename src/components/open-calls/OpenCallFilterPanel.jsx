const fieldClassName =
  'w-full border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[rgba(125,84,46,0.28)]';

export function OpenCallFilterPanel({ filters, onChange }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Artist location
        </span>
        <input
          className={fieldClassName}
          value={filters.location}
          onChange={(event) => onChange('location', event.target.value)}
          placeholder="Detroit, MI"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Search radius
        </span>
        <select
          className={fieldClassName}
          value={filters.radius}
          onChange={(event) => onChange('radius', event.target.value)}
        >
          <option value="Any">Any radius</option>
          <option value="50">Within 50 miles</option>
          <option value="150">Within 150 miles</option>
          <option value="300">Within 300 miles</option>
          <option value="National">National</option>
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Medium
        </span>
        <input
          className={fieldClassName}
          value={filters.medium}
          onChange={(event) => onChange('medium', event.target.value)}
          placeholder="Painting"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Opportunity type
        </span>
        <select
          className={fieldClassName}
          value={filters.opportunityType}
          onChange={(event) => onChange('opportunityType', event.target.value)}
        >
          <option value="Any">Any type</option>
          <option value="Open Call">Open Call</option>
          <option value="Juried Exhibition">Juried Exhibition</option>
          <option value="Residency">Residency</option>
          <option value="Grant">Grant</option>
          <option value="Fellowship">Fellowship</option>
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Max entry fee
        </span>
        <input
          className={fieldClassName}
          type="number"
          min="0"
          value={filters.maxEntryFee}
          onChange={(event) => onChange('maxEntryFee', event.target.value)}
          placeholder="35"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Career level
        </span>
        <select
          className={fieldClassName}
          value={filters.careerLevel}
          onChange={(event) => onChange('careerLevel', event.target.value)}
        >
          <option value="Any">Any level</option>
          <option value="Emerging">Emerging</option>
          <option value="Emerging to Mid-Career">Emerging to Mid-Career</option>
          <option value="Mid-Career">Mid-Career</option>
          <option value="All Levels">All Levels</option>
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Keywords
        </span>
        <input
          className={fieldClassName}
          value={filters.keywords}
          onChange={(event) => onChange('keywords', event.target.value)}
          placeholder="abstract, water, memory"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Deadline range
        </span>
        <select
          className={fieldClassName}
          value={filters.deadlineRange}
          onChange={(event) => onChange('deadlineRange', event.target.value)}
        >
          <option value="Any">Any time</option>
          <option value="14">Next 14 days</option>
          <option value="30">Next 30 days</option>
          <option value="60">Next 60 days</option>
          <option value="90">Next 90 days</option>
        </select>
      </label>
    </div>
  );
}
