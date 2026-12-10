// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";
import { homepageHeroPolicy } from "@/app/constants/policy";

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
const sceneTrack = () => pageContainer.querySelector<HTMLElement>("[data-hero-scene-track]")!;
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

  it("does nothing on mouse hover, however long the dwell", () => {
    dispatchPointer(firstCardSlot(), "pointerover", "mouse", null);
    act(() => vi.advanceTimersByTime(2000));
    expect(isFirstCardFocused()).toBe(false);
    expect(heroCopy().hasAttribute("inert")).toBe(false);
  });

  it("focuses on click, hides the hero copy, and releases on a second click", () => {
    focusFirstCardByTap();
    expect(isFirstCardFocused()).toBe(true);
    expect(firstCardSlot().getAttribute("aria-pressed")).toBe("true");
    expect(heroCopy().hasAttribute("inert")).toBe(true);
    focusFirstCardByTap();
    expect(isFirstCardFocused()).toBe(false);
  });

  it("draws connectors in cobalt, whatever the card accent", () => {
    focusFirstCardByTap();
    const connectorGroup = stage().querySelector("svg[class*=connectors] g");
    expect(connectorGroup?.getAttribute("color")).toBe("rgb(var(--color-accent-primary))");
    focusFirstCardByTap();
  });

  it("marks the track focused so the hero copy fades at every breakpoint", () => {
    focusFirstCardByTap();
    expect(sceneTrack().dataset.heroSceneFocused).toBe("true");
    expect(heroCopy().hasAttribute("inert")).toBe(true);
    expect(homepageHeroPolicy.heroCopyFadeClassName.split(" ")).toContain("[[data-hero-scene-focused=true]_&]:opacity-[0.08]");
    focusFirstCardByTap();
    expect(sceneTrack().dataset.heroSceneFocused).toBe("false");
  });

  it.each(["mouse", "touch", "pen"])("focuses on a click from a %s pointer", (pointerType) => {
    const click = new MouseEvent("click", { bubbles: true });
    Object.defineProperty(click, "pointerType", { value: pointerType });
    act(() => firstCardSlot().dispatchEvent(click));
    expect(isFirstCardFocused()).toBe(true);
  });

  it.each(["Enter", " "])("focuses a card from the keyboard with %j", (key) => {
    expect(firstCardSlot().tabIndex).toBe(0);
    act(() => firstCardSlot().dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })));
    expect(isFirstCardFocused()).toBe(true);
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

  it("keeps focus when the mouse or a touch leaves the stage", () => {
    focusFirstCardByTap();
    dispatchPointer(stage(), "pointerout", "touch", document.body);
    dispatchPointer(stage(), "pointerout", "mouse", document.body);
    expect(isFirstCardFocused()).toBe(true);
  });

  it("releases focus on a click on the empty stage", () => {
    focusFirstCardByTap();
    act(() => stage().dispatchEvent(new MouseEvent("click", { bubbles: true })));
    expect(isFirstCardFocused()).toBe(false);
  });
});
