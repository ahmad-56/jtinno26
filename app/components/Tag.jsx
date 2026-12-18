export default function Tag({ text, compact = false }) {
  return (
    <span className={`inline-block bg-[var(--site-ink)] font-semibold uppercase tracking-wider text-[var(--site-link)] ${compact ? "mt-2 px-1.5 py-1 text-[10px] sm:text-xs" : "px-3 py-2 text-sm"}`}>
      {text}
    </span>
  );
}
