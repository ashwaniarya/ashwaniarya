"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";

import { HeroSceneCard } from "./HeroSceneCard";
import styles from "./HeroScene.module.css";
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

const tagCorners = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;
const designStageWidth = 760;
const focusDwellMilliseconds = 450;

// Matches homepageHeroPolicy.heroCopyFadeClassName: opacity 1 - p * 2.2 reaches 0 here.
const heroCopyHiddenProgress = 1 / 2.2;

const placementFor = (cardIndex: number) => cardPlacements[cardIndex % cardPlacements.length];
const easeInOutQuad = (value: number) => (value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2);

export function HeroScene() {
  const heroSceneCards = getHeroSceneCards();
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const dwellTimerRef = useRef<number>(undefined);
  const scheduleWorldRenderRef = useRef(() => {});
  const [focusedCardIndex, setFocusedCardIndex] = useState<number | null>(null);
  const [stageSize, setStageSize] = useState({ width: designStageWidth, height: 560 });

  const releaseFocus = useCallback(() => {
    window.clearTimeout(dwellTimerRef.current);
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
        stageTop: stageRect.top,
        stageHeight: stage.offsetHeight,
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
      world.style.transform = `translateZ(260px) rotateX(${-placement.rotateX}deg) rotateY(${-placement.rotateY}deg) translate3d(${-placement.x}px, ${-placement.y}px, ${-placement.z}px)`;
    } else {
      scheduleWorldRenderRef.current();
    }
  }, [focusedCardIndex]);

  const stageScale = Math.min(1.5, stageSize.width / designStageWidth);
  const centerX = stageSize.width / 2;
  const centerY = stageSize.height / 2;
  const focusedCard = focusedCardIndex === null ? null : heroSceneCards[focusedCardIndex];
  const focusedFeatureTags = focusedCard?.featureTags.slice(0, tagCorners.length) ?? [];

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      data-hero-scene-stage
      className={styles.stage}
      onClick={(event) => event.target === event.currentTarget && releaseFocus()}
      onPointerLeave={(event) => event.pointerType === "mouse" && releaseFocus()}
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
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse" || isFocused) return;
                  window.clearTimeout(dwellTimerRef.current);
                  dwellTimerRef.current = window.setTimeout(() => setFocusedCardIndex(cardIndex), focusDwellMilliseconds);
                }}
                onPointerLeave={() => window.clearTimeout(dwellTimerRef.current)}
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
          <svg className={styles.connectors} width={stageSize.width} height={stageSize.height}>
            {focusedFeatureTags.map((featureTag, tagIndex) => {
              const [cornerX, cornerY] = tagCorners[tagIndex];
              return (
                <g key={featureTag} color={focusedCard.accentColor}>
                  <circle
                    className={styles.connectorDot}
                    style={{ animationDelay: `${0.25 + tagIndex * 0.12}s` }}
                    cx={centerX + cornerX * 118 * stageScale}
                    cy={centerY + cornerY * 72 * stageScale}
                    r="3.5"
                  />
                  <path
                    pathLength={1}
                    className={styles.connectorLine}
                    style={{ animationDelay: `${0.25 + tagIndex * 0.12}s` }}
                    d={`M${centerX + cornerX * 118 * stageScale} ${centerY + cornerY * 72 * stageScale}L${centerX + cornerX * 210 * stageScale} ${centerY + cornerY * 150 * stageScale}`}
                  />
                </g>
              );
            })}
          </svg>
          {focusedFeatureTags.map((featureTag, tagIndex) => {
            const [cornerX, cornerY] = tagCorners[tagIndex];
            const pillAnchorX = centerX + cornerX * 214 * stageScale;
            return (
              <span
                key={featureTag}
                className={styles.tagPill}
                data-side={cornerX < 0 ? "left" : "right"}
                style={{
                  left: pillAnchorX,
                  top: centerY + cornerY * 150 * stageScale,
                  maxWidth: (cornerX < 0 ? pillAnchorX : stageSize.width - pillAnchorX) - 8,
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
            style={{ top: centerY + 128 * stageScale, borderColor: focusedCard.accentColor }}
            {...(focusedCard.linkHref.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {focusedCard.title} ↗
          </a>
        </div>
      ) : null}
    </div>
  );
}
