export function SectionHeader({ kicker, title, subtitle }) {
  return (
    <div className="space-y-2 max-w-3xl">
      <p className="text-[0.65rem] uppercase tracking-[0.3em] text-sap-muted">
        {kicker}
      </p>
      <h2 className="text-2xl font-light tracking-tight text-sap-foreground md:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm text-sap-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
