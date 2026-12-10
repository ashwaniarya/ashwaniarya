import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Heading } from "@/design-system/tokens/Typography";

describe("Heading", () => {
  it.each([
    ["h1", "text-h1"],
    ["h2", "text-h2"],
    ["h3", "text-h3"],
    ["h4", "text-h3"],
  ] as const)("level %s uses the %s scale token", (level, token) => {
    const html = renderToStaticMarkup(<Heading level={level}>Title</Heading>);
    expect(html).toContain(`class="${token} `);
    expect(html).toContain("font-semibold");
  });

  it("keeps h1 tracking as a class", () => {
    expect(renderToStaticMarkup(<Heading level="h1">T</Heading>)).toContain("tracking-[-0.02em]");
  });
});
