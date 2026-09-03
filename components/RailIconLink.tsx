"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MainNavItem } from "@venore/theme-sdk";
import { cn, NavIcon } from "@venore/theme-sdk/ui";

// Item do rail de comando (CommandRail) — só ícone, sempre 40px. O rótulo (e, pra agregador, a
// lista de filhos) aparece num flyout ao lado no hover/foco, CSS-only. Client component só por
// causa de usePathname (mesmo motivo do antigo NavTab). Indicador de item ativo = entalhe de
// escudo (barra vertical carmim colada na borda esquerda) — a "marca" metálica do tema.
function isDescendantActive(item: MainNavItem, pathname: string | null): boolean {
  if (item.href === null) return item.children.some((child) => isDescendantActive(child, pathname));
  return item.href === pathname;
}

const BUTTON_BASE =
  "group/rail relative flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground ui-motion-base outline-none hover:bg-accent/14 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

const NOTCH = "absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-r-sm bg-accent";

const FLYOUT =
  "pointer-events-none invisible absolute left-full top-1/2 z-50 ml-2 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs font-medium text-popover-foreground opacity-0 shadow-float ui-motion-base group-hover/rail:visible group-hover/rail:pointer-events-auto group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-focus-within/rail:visible group-focus-within/rail:pointer-events-auto group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100";

const FLYOUT_MENU =
  "pointer-events-none invisible absolute left-full top-1/2 z-50 ml-2 w-52 -translate-x-1 -translate-y-1/2 rounded-md border border-border bg-popover p-1.5 text-popover-foreground opacity-0 shadow-float ui-motion-base group-hover/rail:visible group-hover/rail:pointer-events-auto group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-focus-within/rail:visible group-focus-within/rail:pointer-events-auto group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100";

export function RailIconLink({ item }: { item: MainNavItem }) {
  const pathname = usePathname();

  if (item.href === null) {
    const active = isDescendantActive(item, pathname);
    return (
      <div className={cn(BUTTON_BASE, active && "text-foreground")}>
        {active && <span aria-hidden="true" className={NOTCH} />}
        <NavIcon iconKey={item.icon} className="size-5 shrink-0" />
        <div className={FLYOUT_MENU}>
          <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-caps text-muted-foreground">{item.label}</p>
          <div className="flex flex-col gap-0.5">
            {item.children.map((child) =>
              child.href === null ? (
                <p key={child.key} className="px-2 py-1 text-xs text-muted-foreground">
                  {child.label}
                </p>
              ) : (
                <Link
                  key={child.key}
                  href={child.href}
                  className="rounded-sm px-2 py-1.5 text-sm ui-motion-base outline-none hover:bg-accent/14 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {child.label}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    );
  }

  const active = pathname === item.href;
  return (
    <Link href={item.href} aria-current={active ? "page" : undefined} className={cn(BUTTON_BASE, active && "text-foreground")}>
      {active && <span aria-hidden="true" className={NOTCH} />}
      <NavIcon iconKey={item.icon} className="size-5 shrink-0" />
      <span className={FLYOUT}>{item.label}</span>
    </Link>
  );
}
