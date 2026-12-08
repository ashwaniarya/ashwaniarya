// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";

import { HeroScene } from "./HeroScene";

class InertObserver {
  observe() {}
  disconnect() {}
}

const firstCardSlug = getHeroSceneCards()[0].slug;
let pageRoot: Root;
let pageContainer: HTMLDivElement;

const firstCardSlot = () => pageContainer.querySelector<HTMLElement>(`[data-hero-scene-card="${firstCardSlug}"]`)!;
const stage = () => pageContainer.querySelector<HTMLElement>("[data-hero-scene-stage]")!;
const heroCopy = () => pageContainer.querySelector<HTMLElement>("[data-hero-copy]")!;
const isFirstCardFocused = () => firstCardSlot().dataset.state === "focused";

function dispatchPointer(target: Element, type: "pointerover" | "pointerout", pointerType: string, relatedTarget: Element | null) {
  const pointerEvent = new MouseEvent(type, { bubbles: true, relatedTarget });
  Object.defineProperty(pointerEvent, "pointerType", { value: pointerType });
  act(() => target.dispatchEvent(pointerEvent));
}

function focusFirstCardByTap() {
  act(() => firstCardSlot().dispatchEvent(new MouseEvent("click", { bubbles: true })));
}

describe("HeroScene focus behaviour", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("ResizeObserver", InertObserver);
    vi.stubGlobal("IntersectionObserver", InertObserver);
    vi.stubGlobal("requestAnimationFrame", (renderFrame: FrameRequestCallback) => setTimeout(() => renderFrame(0), 16));
    vi.stubGlobal("cancelAnimationFrame", (frameId: number) => clearTimeout(frameId));
    pageContainer = document.createElement("div");
    pageContainer.innerHTML = '<div data-hero-scene-track><div data-hero-copy><a href="#work">View work</a></div><div id="scene-root"></div></div>';
    document.body.append(pageContainer);
    pageRoot = createRoot(pageContainer.querySelector("#scene-root")!);
    act(() => pageRoot.render(<HeroScene />));
  });

  afterEach(() => {
    act(() => pageRoot.unmount());
    pageContainer.remove();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("focuses a card after a 450ms mouse dwell and hides the hero copy from the keyboard", () => {
    dispatchPointer(firstCardSlot(), "pointerover", "mouse", null);
    act(() => vi.advanceTimersByTime(449));
    expect(isFirstCardFocused()).toBe(false);
    act(() => vi.advanceTimersByTime(1));
    expect(isFirstCardFocused()).toBe(true);
    expect(heroCopy().hasAttribute("inert")).toBe(true);
  });

  it("does not focus when the mouse leaves before the dwell ends", () => {
    dispatchPointer(firstCardSlot(), "pointerover", "mouse", null);
    act(() => vi.advanceTimersByTime(300));
    dispatchPointer(firstCardSlot(), "pointerout", "mouse", stage());
    act(() => vi.advanceTimersByTime(500));
    expect(isFirstCardFocused()).toBe(false);
  });

  it("releases focus on Escape and restores the hero copy", () => {
    focusFirstCardByTap();
    expect(isFirstCardFocused()).toBe(true);
    act(() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })));
    expect(isFirstCardFocused()).toBe(false);
    act(() => vi.runOnlyPendingTimers());
    expect(heroCopy().hasAttribute("inert")).toBe(false);
  });

  it("releases focus on a backdrop click", () => {
    focusFirstCardByTap();
    const focusOverlay = stage().lastElementChild!;
    act(() => focusOverlay.dispatchEvent(new MouseEvent("click", { bubbles: true })));
    expect(isFirstCardFocused()).toBe(false);
  });

  it("releases focus when the mouse leaves the stage but not when a touch does", () => {
    focusFirstCardByTap();
    dispatchPointer(stage(), "pointerout", "touch", document.body);
    expect(isFirstCardFocused()).toBe(true);
    dispatchPointer(stage(), "pointerout", "mouse", document.body);
    expect(isFirstCardFocused()).toBe(false);
  });
});
