export function SectionCard({ className = '', children }) {
  return (
    <section
      className={`border-y border-[var(--color-line)] bg-[rgba(248,244,237,0.42)] px-0 py-5 sm:py-6 ${className}`}
    >
      {children}
    </section>
  );
}
