import type { ReactNode } from "react";

import { meshGlowBackdropPolicy } from "@/app/constants/policy";

export type MeshGlowBackdropProps = Readonly<{
  children: ReactNode;
  /** Merged visual shell: border, bg-surface, padding, shadow, rounded, etc. */
  className: string;
  /**
   * Let children overflow the shell (carousels that bleed to the viewport edge). The glows are then
   * clipped by an inner rounded layer, so they still stay inside the panel.
   */
  bleed?: boolean;
  /** Decorative layer between the glows and the content, filling the whole shell. */
  backdrop?: ReactNode;
}>;

/**
 * Cobalt + magenta mesh glows + soft accent wash — same atmosphere as case study reading canvas.
 */
export function MeshGlowBackdrop({ children, className, bleed = false, backdrop }: MeshGlowBackdropProps) {
  const glows = (
    <>
      <div aria-hidden className={meshGlowBackdropPolicy.primaryOrbClassName} />
      <div aria-hidden className={meshGlowBackdropPolicy.secondaryOrbClassName} />
      <div aria-hidden className={meshGlowBackdropPolicy.accentWashOrbClassName} />
    </>
  );
  return (
    <div className={`relative isolate ${bleed ? "" : "overflow-hidden "}${className}`.trim()} data-bleed={bleed || undefined}>
      {bleed ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
          {glows}
        </div>
      ) : (
        glows
      )}
      {backdrop}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
