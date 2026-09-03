import { Globe2, ShieldCheck } from "lucide-react";
import type { MainNavItem, NavItem, SidebarLeftSlotProps } from "@venore/theme-sdk";
import { cn } from "@venore/theme-sdk/ui";
import { RailIconLink } from "./RailIconLink";

// Rail de comando — coluna fina só de ícones (40px), altura inteira da viewport abaixo do Header,
// no espírito "activity bar". Distinta do Slime (coluna de texto colapsável), do Druids/Nightcity
// (rail de 15rem que expande e mostra rótulo) e do antigo Kazordoon (abas horizontais): aqui NÃO
// expande — o rótulo só aparece em flyout no hover/foco, e o "você está aqui" mora na CommandBar
// abaixo do Header, não no rail.
//
// `collapsed`/`onToggleCollapsed` do contrato não têm significado num rail de largura fixa — não
// são usados (o contrato só exige aceitar as props). Sem mobile-nav-store/drawer neste tema:
// abaixo de lg o rail vira uma faixa horizontal rolável, e agregadores são achatados nos filhos
// folha (o flyout de hover não serve a toque). Server component — o único client é RailIconLink
// (usePathname); a troca site/admin é só um <form> com server action, sem estado.

function flattenLeaves(items: MainNavItem[]): NavItem[] {
  const out: NavItem[] = [];
  for (const item of items) {
    if (item.href === null) out.push(...flattenLeaves(item.children));
    else out.push({ key: item.key, label: item.label, href: item.href, icon: item.icon });
  }
  return out;
}

function RailModeToggle({ isAdmin, onToggleNavMode }: { isAdmin: boolean; onToggleNavMode: () => Promise<void> }) {
  return (
    <form action={onToggleNavMode}>
      <button
        type="submit"
        aria-label={isAdmin ? "Sair do admin" : "Ir para a área administrativa"}
        className="group/rail relative flex size-10 items-center justify-center rounded-md border border-border bg-card text-muted-foreground ui-motion-base outline-none hover:border-ring hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {isAdmin ? (
          <ShieldCheck className="size-5 shrink-0 text-accent" aria-hidden="true" />
        ) : (
          <Globe2 className="size-5 shrink-0" aria-hidden="true" />
        )}
        <span className="pointer-events-none invisible absolute left-full top-1/2 z-50 ml-2 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs font-medium text-popover-foreground opacity-0 shadow-float ui-motion-base group-hover/rail:visible group-hover/rail:pointer-events-auto group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-focus-within/rail:visible group-focus-within/rail:pointer-events-auto group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100">
          {isAdmin ? "Sair do admin" : "Administração"}
        </span>
      </button>
    </form>
  );
}

export function CommandRail({ enabled, navMode, navItems, navGroups, canToggleAdminNav, onToggleNavMode }: SidebarLeftSlotProps) {
  if (!enabled) return null;

  const isAdmin = navMode === "admin";
  const desktopItems: MainNavItem[] = isAdmin ? navGroups.flatMap((g) => g.items) : navItems;
  const mobileItems: NavItem[] = isAdmin ? navGroups.flatMap((g) => g.items) : flattenLeaves(navItems);

  return (
    <>
      {/* desktop — coluna vertical fixa sob o Header (h-14 = 3.5rem) */}
      <aside
        data-command-rail
        data-nav-mode={navMode}
        className={cn(
          "sticky top-14 hidden h-[calc(100svh-3.5rem)] w-14 shrink-0 flex-col items-center gap-1 border-r py-3 lg:flex",
          isAdmin ? "border-ring bg-(image:--sidebar-bg-admin)" : "border-border bg-(image:--sidebar-bg)",
        )}
      >
        {desktopItems.map((item) => (
          <RailIconLink key={item.key} item={item} />
        ))}
        {desktopItems.length === 0 && <span className="text-[10px] text-muted-foreground/56">—</span>}

        {canToggleAdminNav && (
          <div className="mt-auto pt-2">
            <RailModeToggle isAdmin={isAdmin} onToggleNavMode={onToggleNavMode} />
          </div>
        )}
      </aside>

      {/* mobile — faixa horizontal rolável */}
      <nav
        data-command-rail
        data-nav-mode={navMode}
        className={cn(
          "sticky top-14 z-30 flex items-center gap-1 overflow-x-auto border-b px-3 py-2 lg:hidden",
          isAdmin ? "border-ring bg-(image:--sidebar-bg-admin)" : "border-border bg-(image:--sidebar-bg)",
        )}
      >
        {mobileItems.map((item) => (
          <RailIconLink key={item.key} item={item} />
        ))}
        {mobileItems.length === 0 && <span className="px-2 text-xs text-muted-foreground/56">—</span>}
        {canToggleAdminNav && (
          <div className="ml-auto pl-2">
            <RailModeToggle isAdmin={isAdmin} onToggleNavMode={onToggleNavMode} />
          </div>
        )}
      </nav>
    </>
  );
}
