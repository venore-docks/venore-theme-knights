import Link from "next/link";
import type { HeaderSlotProps } from "@venore/theme-sdk";
import { PlatformBrand } from "./PlatformBrand";
import { UserMenu } from "./UserMenu";

// Faixa única e estática — sem mecânica de encolher ao rolar. Placa de aço (bg-card sobre a
// textura escovada do app) com fio inferior de 1px; a navegação de verdade mora no CommandRail e
// na CommandBar (Shell), aqui ficam só marca, header-nav e user.
export function HeaderSlot({ brand, userbarEnabled, headerNavItems, user, canAccessAdmin, onSignOut }: HeaderSlotProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center justify-between gap-6 border-b border-border bg-card px-6 text-foreground shadow-header">
      <div className="flex min-w-0 items-center gap-6">
        <Link href="/" aria-label={brand.name} className="py-2 inline-flex min-w-0 items-center">
          <PlatformBrand {...brand} isScrolled={false} />
        </Link>

        {headerNavItems.length > 0 && (
          <nav className="hidden items-center gap-5 md:flex">
            {headerNavItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-muted-foreground ui-motion-base outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {userbarEnabled ? (
        user ? (
          <UserMenu user={user} canAccessAdmin={canAccessAdmin} onSignOut={onSignOut} />
        ) : (
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground ui-motion-base outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            Entrar
          </Link>
        )
      ) : null}
    </header>
  );
}
