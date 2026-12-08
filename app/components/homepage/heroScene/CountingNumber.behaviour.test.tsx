// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CountingNumber } from "./HeroSceneCard";

let reportVisibility: (isIntersecting: boolean) => void = () => {};

function mountCounter(prefersReducedMotion: boolean) {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  vi.stubGlobal("matchMedia", () => ({ matches: prefersReducedMotion }));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        reportVisibility = (isIntersecting) => callback([{ isIntersecting }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  const requestFrame = vi.fn((tick: FrameRequestCallback) => setTimeout(() => tick(1000), 0) as unknown as number);
  vi.stubGlobal("requestAnimationFrame", requestFrame);
  vi.stubGlobal("cancelAnimationFrame", (frameId: number) => clearTimeout(frameId));
  const container = document.createElement("div");
  act(() => createRoot(container).render(<CountingNumber from={24} to={6} suffix="s" />));
  return { container, requestFrame };
}

describe("CountingNumber", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("counts only while on screen and writes the value straight to the DOM", () => {
    vi.useFakeTimers();
    const { container, requestFrame } = mountCounter(false);
    expect(requestFrame).not.toHaveBeenCalled();
    reportVisibility(true);
    vi.advanceTimersByTime(1);
    expect(container.textContent).not.toBe("6s");
    reportVisibility(false);
    const framesWhileVisible = requestFrame.mock.calls.length;
    vi.advanceTimersByTime(50);
    expect(requestFrame.mock.calls.length).toBe(framesWhileVisible);
  });

  it("keeps the final value and never animates with reduced motion", () => {
    const { container, requestFrame } = mountCounter(true);
    expect(container.textContent).toBe("6s");
    expect(requestFrame).not.toHaveBeenCalled();
  });
});
