import type { ThemeShellProps } from "@venore/theme-sdk";
import { HeaderSlot } from "./HeaderSlot";
import { FooterSlot } from "./FooterSlot";
import { ContentSlot } from "./ContentSlot";
import { SidebarLeftSlot } from "./SidebarLeftSlot";

// "Bastion" — header full-width no topo, sidebar à esquerda com borda grossa (muralha, ver
// SidebarLeftSlot.tsx) e cantos quase retos (--radius baixo em theme.css). A trilha de navegação
// (Breadcrumbs.tsx) vira uma faixa/banner com fundo e borda embaixo, entre o header e o
// conteúdo — não mais uma linha fina de texto. A árvore em si é a mais simples possível; a
// identidade "heráldica" vem da espessura das bordas e da faixa de trilha, não de um arranjo
// exótico de regiões.
export function Shell({
  header,
  footer,
  sidebarLeft,
  children,
  sidebarContextualEnabled,
  sidebarContextual,
  breadcrumbs,
  breadcrumbsJsonLd,
}: ThemeShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <HeaderSlot {...header} />
      <div className="flex flex-1">
        <SidebarLeftSlot {...sidebarLeft} />
        <div className="flex min-w-0 flex-1 flex-col">
          <ContentSlot
            sidebarContextualEnabled={sidebarContextualEnabled}
            sidebarContextual={sidebarContextual}
            breadcrumbs={breadcrumbs}
            breadcrumbsJsonLd={breadcrumbsJsonLd}
          >
            {children}
          </ContentSlot>
          <FooterSlot {...footer} />
        </div>
      </div>
    </div>
  );
}
