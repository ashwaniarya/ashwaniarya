import type { ReactNode } from "react";

export default function DesignSystemRouteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="contents" data-plain-background>
      {children}
    </div>
  );
}
