// Marca do tema Knights (vocação de Tibia) — símbolo em currentColor, nome de brand.name.
export function BrandMark({ name }: { name: string }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5 text-foreground">
      <svg viewBox="0 0 32 32" role="img" aria-hidden="true" className="size-7 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M16 3l11 3v9c0 7-5 11-11 14-6-3-11-7-11-14V6z"/>
  <path d="M16 3v27M6 12h20"/>
      </svg>
      <span className="min-w-0 truncate font-[700] tracking-[0.06em]">{name}</span>
    </span>
  );
}
