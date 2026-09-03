import type { ThemeShellProps } from "@venore/theme-sdk";
import { CommandBar } from "./CommandBar";
import { CommandRail } from "./CommandRail";
import { ContentSlot } from "./ContentSlot";
import { FooterSlot } from "./FooterSlot";
import { HeaderSlot } from "./HeaderSlot";

// "Híbrido barra de comando" (docs/themes/shell-contract.md — Abordagem A). Header full-width no
// topo; abaixo, um rail fino SÓ DE ÍCONES (CommandRail, altura inteira) à esquerda + a coluna de
// conteúdo, e no topo dessa coluna uma barra de comando contextual (CommandBar) com o "você está
// aqui". Nenhum dos outros temas concorda em onde mora a navegação: coluna de texto colapsável
// (Slime), rail de 15rem que expande (Nightcity), abas horizontais (Kazordoon antigo) — aqui é
// rail de ícones não-expansível + barra contextual, dois elementos que só juntos fazem sentido.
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
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <HeaderSlot {...header} />
      <div className="flex flex-1 flex-col lg:flex-row">
        <CommandRail {...sidebarLeft} />
        <div className="flex min-w-0 flex-1 flex-col">
          <CommandBar breadcrumbs={breadcrumbs} breadcrumbsJsonLd={breadcrumbsJsonLd} navMode={sidebarLeft.navMode} />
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
