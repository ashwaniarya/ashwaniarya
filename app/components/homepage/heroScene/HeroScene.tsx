"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";
import { chipPolicy } from "@/app/constants/policy";

import { HeroSceneCard } from "./HeroSceneCard";
import styles from "./HeroScene.module.css";
import { heroSceneFocusLayout } from "./heroSceneFocusLayout";
import { heroSceneScrollProgress } from "./heroSceneScrollProgress";

type CardPlacement = Readonly<{ x: number; y: number; z: number; rotateY: number; rotateX: number }>;

const cardPlacements: readonly CardPlacement[] = [
  { x: -540, y: -220, z: -140, rotateY: 30, rotateX: 6 },
  { x: -250, y: -310, z: -460, rotateY: 18, rotateX: -4 },
  { x: 60, y: -340, z: -700, rotateY: 0, rotateX: 8 },
  { x: 340, y: -290, z: -400, rotateY: -20, rotateX: -6 },
  { x: 580, y: -190, z: -120, rotateY: -32, rotateX: 4 },
  { x: -620, y: 60, z: -500, rotateY: 34, rotateX: -2 },
  { x: 620, y: 80, z: -540, rotateY: -34, rotateX: 2 },
  { x: -480, y: 280, z: -220, rotateY: 24, rotateX: -8 },
  { x: -170, y: 340, z: -580, rotateY: 12, rotateX: 6 },
  { x: 180, y: 330, z: -320, rotateY: -12, rotateX: -6 },
  { x: 480, y: 290, z: -180, rotateY: -24, rotateX: 8 },
  { x: 0, y: 0, z: -950, rotateY: 0, rotateX: 0 },
];

const maxFeatureTags = 4;
const designStageWidth = 760;

// Matches homepageHeroPolicy.heroCopyFadeClassName: opacity 1 - p * 2.2 reaches 0 here.
const heroCopyHiddenProgress = 1 / 2.2;

const placementFor = (cardIndex: number) => cardPlacements[cardIndex % cardPlacements.length];
const easeInOutQuad = (value: number) => (value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2);

export function HeroScene() {
  const heroSceneCards = getHeroSceneCards();
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const scheduleWorldRenderRef = useRef(() => {});
  const [focusedCardIndex, setFocusedCardIndex] = useState<number | null>(null);
  const [stageSize, setStageSize] = useState({ width: designStageWidth, height: 560 });
  const [focusedCardHeight, setFocusedCardHeight] = useState(144);

  const releaseFocus = useCallback(() => {
    setFocusedCardIndex(null);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const world = worldRef.current;
    if (!stage || !world) return;
    const track = stage.closest<HTMLElement>("[data-hero-scene-track]") ?? stage;
    const heroCopy = track.querySelector("[data-hero-copy]");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    let isOnScreen = true;
    let animationFrameId = 0;
    let stageRect = stage.getBoundingClientRect();

    const renderWorld = () => {
      animationFrameId = 0;
      stageRect = stage.getBoundingClientRect();
      if (stage.dataset.heroSceneFocused === "true") return;
      const trackRect = track.getBoundingClientRect();
      const scrollProgress = heroSceneScrollProgress({
        trackTop: trackRect.top,
        trackHeight: trackRect.height,
        prefersReducedMotion,
      });
      const eased = easeInOutQuad(scrollProgress);
      const parallaxX = prefersReducedMotion ? 0 : pointer.x;
      const parallaxY = prefersReducedMotion ? 0 : pointer.y;
      track.style.setProperty("--hero-scene-progress", String(scrollProgress));
      heroCopy?.toggleAttribute("inert", scrollProgress >= heroCopyHiddenProgress);
      world.style.transform = `translateZ(${220 - 820 * eased}px) rotateX(${-8 + 14 * eased - parallaxY * 5}deg) rotateY(${-12 * eased + parallaxX * 7}deg)`;
    };
    const scheduleRender = () => {
      if (isOnScreen && !animationFrameId) animationFrameId = requestAnimationFrame(renderWorld);
    };
    scheduleWorldRenderRef.current = scheduleRender;
    const trackPointer = (event: PointerEvent) => {
      pointer.x = ((event.clientX - stageRect.left) / stageRect.width) * 2 - 1;
      pointer.y = ((event.clientY - stageRect.top) / stageRect.height) * 2 - 1;
      scheduleRender();
    };
    const releaseOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") releaseFocus();
    };
    const resizeObserver = new ResizeObserver(([entry]) => {
      setStageSize({ width: entry.contentRect.width, height: entry.contentRect.height });
      scheduleRender();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      stage.dataset.heroScenePaused = String(!isOnScreen);
      scheduleRender();
    });

    resizeObserver.observe(stage);
    visibilityObserver.observe(stage);
    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("pointermove", trackPointer, { passive: true });
    window.addEventListener("keydown", releaseOnEscape);
    renderWorld();
    return () => {
      cancelAnimationFrame(animationFrameId);
      releaseFocus();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("pointermove", trackPointer);
      window.removeEventListener("keydown", releaseOnEscape);
    };
  }, [releaseFocus]);

  const stageScale = Math.min(1.5, stageSize.width / designStageWidth);
  const focusedCard = focusedCardIndex === null ? null : heroSceneCards[focusedCardIndex];
  const focusedFeatureTags = focusedCard?.featureTags.slice(0, maxFeatureTags) ?? [];
  const focusLayout = heroSceneFocusLayout({
    stageWidth: stageSize.width,
    stageHeight: stageSize.height,
    stageScale,
    focusedCardHeight,
    tagCount: focusedFeatureTags.length,
  });

  useEffect(() => {
    const stage = stageRef.current;
    const world = worldRef.current;
    if (!stage || !world) return;
    const isFocused = focusedCardIndex !== null;
    stage.dataset.heroSceneFocused = String(isFocused);
    const track = stage.closest("[data-hero-scene-track]");
    track?.setAttribute("data-hero-scene-focused", String(isFocused));
    if (isFocused) {
      track?.querySelector("[data-hero-copy]")?.setAttribute("inert", "");
      const placement = placementFor(focusedCardIndex);
      const focusedFace = stage.querySelectorAll<HTMLElement>("[data-hero-scene-card-face]")[focusedCardIndex];
      if (focusedFace?.offsetHeight) setFocusedCardHeight(focusedFace.offsetHeight);
      world.style.transform = `translateZ(${focusLayout.focusDepth}px) rotateX(${-placement.rotateX}deg) rotateY(${-placement.rotateY}deg) translate3d(${-placement.x}px, ${-placement.y}px, ${-placement.z}px)`;
    } else {
      scheduleWorldRenderRef.current();
    }
  }, [focusedCardIndex, focusLayout.focusDepth]);

  return (
    <div
      ref={stageRef}
      data-hero-scene-stage

      className={styles.stage}
      onClick={(event) => event.target === event.currentTarget && releaseFocus()}
    >
      <div className={styles.camera} style={{ transform: `scale(${stageScale})` }}>
        <div ref={worldRef} className={styles.world}>
          {heroSceneCards.map((card, cardIndex) => {
            const placement = placementFor(cardIndex);
            const isFocused = cardIndex === focusedCardIndex;
            return (
              <div
                key={card.slug}
                data-hero-scene-card={card.slug}
                className={styles.cardSlot}
                data-state={focusedCardIndex === null ? "idle" : isFocused ? "focused" : "dimmed"}
                style={{ transform: `translate3d(${placement.x}px, ${placement.y}px, ${placement.z}px) rotateY(${placement.rotateY}deg) rotateX(${placement.rotateX}deg)` } as CSSProperties}
                role="button"
                tabIndex={0}
                aria-label={card.title}
                aria-pressed={isFocused}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  setFocusedCardIndex(isFocused ? null : cardIndex);
                }}
                onClick={() => setFocusedCardIndex(isFocused ? null : cardIndex)}
              >
                <HeroSceneCard card={card} floatDelaySeconds={cardIndex * 0.7} />
              </div>
            );
          })}
        </div>
      </div>
      {focusedCard ? (
        <div key={focusedCard.slug} className={styles.focusOverlay} onClick={releaseFocus}>
          <svg aria-hidden="true" className={styles.connectors} width={stageSize.width} height={stageSize.height}>
            {focusedFeatureTags.map((featureTag, tagIndex) => {
              const tagPlacement = focusLayout.tags[tagIndex];
              return (
                <g key={featureTag} color="rgb(var(--color-accent-primary))">
                  <circle
                    className={styles.connectorDot}
                    style={{ animationDelay: `${0.25 + tagIndex * 0.12}s` }}
                    cx={tagPlacement.dotX}
                    cy={tagPlacement.dotY}
                    r="3.5"
                  />
                  <path
                    pathLength={1}
                    className={styles.connectorLine}
                    style={{ animationDelay: `${0.25 + tagIndex * 0.12}s` }}
                    d={`M${tagPlacement.dotX} ${tagPlacement.dotY}L${tagPlacement.lineEndX} ${tagPlacement.lineEndY}`}
                  />
                </g>
              );
            })}
          </svg>
          {focusedFeatureTags.map((featureTag, tagIndex) => {
            const tagPlacement = focusLayout.tags[tagIndex];
            return (
              <span
                key={featureTag}
                className={`${styles.tagPill} ${chipPolicy.neutralClassName}`}
                style={{
                  left: tagPlacement.pillX,
                  top: tagPlacement.pillY,
                  maxWidth: tagPlacement.pillMaxWidth,
                  translate: tagPlacement.pillTranslate,
                  animationDelay: `${0.35 + tagIndex * 0.12}s`,
                }}
              >
                {featureTag}
              </span>
            );
          })}
          <a
            className={styles.nameChip}
            href={focusedCard.linkHref}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            style={{ top: focusLayout.chipTop, borderColor: focusedCard.accentColor }}
            {...(focusedCard.linkHref.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {focusedCard.title} ↗
          </a>
        </div>
      ) : null}
    </div>
  );
}
