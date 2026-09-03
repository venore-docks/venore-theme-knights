import Link from "next/link";
import { ChevronRight, Command } from "lucide-react";
import type { BreadcrumbItem, NavMode } from "@venore/theme-sdk";

// Barra de comando contextual — faixa fina logo abaixo do Header, o "você está aqui" do tema.
// Sempre visível (ao contrário do Breadcrumbs do Slime, que some quando a trilha é vazia): quando
// não há trilha, mostra só o marcador de modo. Par estrutural do rail de ícones — juntos formam o
// "híbrido barra de comando". Fio de aço na borda inferior (identidade metálica, theme.css
// [data-command-bar]).
export function CommandBar({
  breadcrumbs,
  breadcrumbsJsonLd,
  navMode,
}: {
  breadcrumbs: BreadcrumbItem[];
  breadcrumbsJsonLd: Record<string, unknown> | null;
  navMode: NavMode;
}) {
  return (
    <>
      <div data-command-bar className="border-b border-border bg-(image:--app-background)">
        <div className="mx-auto flex h-11 w-full max-w-6xl items-center gap-3 px-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-caps text-muted-foreground">
            <Command aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
            {navMode === "admin" ? "Admin" : "Comando"}
          </span>

          {breadcrumbs.length > 0 && (
            <>
              <span aria-hidden="true" className="h-4 w-px bg-border" />
              <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
                <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  {breadcrumbs.map((item, index) => (
                    <li key={item.key} className="flex items-center gap-1.5">
                      {index > 0 && <ChevronRight aria-hidden="true" className="size-3 shrink-0 text-muted-foreground/50" />}
                      {item.current ? (
                        <span aria-current="page" className="font-medium text-foreground">
                          {item.label}
                        </span>
                      ) : item.href ? (
                        <Link href={item.href} className="ui-motion-base hover:text-foreground">
                          {item.label}
                        </Link>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            </>
          )}
        </div>
      </div>
      {breadcrumbsJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }} />
      )}
    </>
  );
}
