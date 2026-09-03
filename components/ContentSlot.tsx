import type { ContentSlotProps } from "@venore/theme-sdk";

// A trilha (breadcrumbs) foi promovida pra CommandBar do Shell — este slot não a renderiza mais.
// Fundo com a textura de aço escovado (--app-background), só uma folha de leitura centrada por
// cima.
export function ContentSlot({ children, sidebarContextualEnabled, sidebarContextual }: ContentSlotProps) {
  const showAside = sidebarContextualEnabled && sidebarContextual != null;

  return (
    <div data-sidebar-contextual={showAside} className="flex-1 bg-(image:--app-background)">
      <div className={`mx-auto flex w-full max-w-6xl gap-10 px-6 py-10 ${showAside ? "flex-col lg:flex-row" : ""}`}>
        <main className="min-w-0 flex-1 text-foreground">{children}</main>
        {showAside && (
          <aside className="w-full shrink-0 border-border pt-6 text-foreground lg:w-64 lg:border-l lg:pt-0 lg:pl-8">
            {sidebarContextual}
          </aside>
        )}
      </div>
    </div>
  );
}
