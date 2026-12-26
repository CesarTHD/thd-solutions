import type { ReactNode } from "react";

const widths = {
  default: "max-w-6xl",
  /** Coluna de leitura (posts do blog, textos longos). */
  narrow: "max-w-3xl",
} as const;

/**
 * Largura máxima e margens laterais. Use `size` para mudar a largura: um
 * `max-w-*` em `className` não substitui o padrão, pois os dois utilitários
 * entram no mesmo elemento e vence o que aparece depois no CSS.
 */
export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: keyof typeof widths;
}) {
  return <div className={`mx-auto w-full px-5 sm:px-6 lg:px-8 ${widths[size]} ${className}`}>{children}</div>;
}
