"use client";

import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";

import { calculateSwipeSlots, findNearestSlotIndex, type SwipeSlots } from "@/app/components/homepage/selectedWorkSwipeSlots";
import { homepageSelectedWorkSectionPolicy } from "@/app/constants/policy";

export type HorizontalSnapScrollerProps = Readonly<{
  label: string;
  children: ReactNode;
}>;

function getCards(scroller: HTMLElement): HTMLElement[] {
  return Array.from(scroller.querySelectorAll<HTMLElement>(":scope > ul > li"));
}

function measureSwipeSlots(container: HTMLElement, cards: readonly HTMLElement[]): SwipeSlots {
  const firstCard = cards[0];
  const lastCard = cards[cards.length - 1];
  const cardWidth = firstCard?.offsetWidth ?? 0;
  // Averaged over the row, because offsetLeft rounds each card to a whole pixel.
  const cardPitch = cards.length > 1 ? (lastCard.offsetLeft - firstCard.offsetLeft) / (cards.length - 1) : cardWidth;
  return calculateSwipeSlots({ containerWidth: container.clientWidth, cardWidth, cardPitch, cardCount: cards.length });
}

/** The browser rounds scroll positions, so a slot counts as reached within this distance. */
const slotReachedTolerancePx = 2;
/** A mouse press becomes a drag only past this distance, so plain clicks on links still work. */
const dragStartThresholdPx = 6;
/** A drag shorter than this springs back to the slot it started on. */
const dragStepThresholdPx = 40;
const dragExcludedTargetSelector = "input, textarea, select, [contenteditable], dialog";

function scrollBehavior(): ScrollBehavior {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/**
 * Focusable scroll-snap region (snap lives on this scrolling element). Touch swipes and trackpads
 * scroll it natively, arrow keys scroll it once focused, and prev/next, snapping and mouse drags all
 * move by one slot: as many whole cards as the container shows, re-measured when it resizes.
 * Prev is aria-disabled at the start and Next at the end (they stay focusable, so keyboard focus is not lost).
 */
export function HorizontalSnapScroller({ label, children }: HorizontalSnapScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const swipeSlotsRef = useRef<SwipeSlots>({ visibleCardCount: 1, scrollPositions: [0] });
  const regionId = useId();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const lastSlotPosition = swipeSlotsRef.current.scrollPositions.at(-1) ?? 0;
    setAtStart(scroller.scrollLeft <= slotReachedTolerancePx);
    setAtEnd(scroller.scrollLeft >= lastSlotPosition - slotReachedTolerancePx);
  }, []);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const scroller = scrollerRef.current;
    if (!container || !scroller) return;
    const measure = () => {
      const cards = getCards(scroller);
      swipeSlotsRef.current = measureSwipeSlots(container, cards);
      const { visibleCardCount } = swipeSlotsRef.current;
      cards.forEach((card, cardIndex) => {
        card.style.scrollSnapAlign = cardIndex % visibleCardCount === 0 ? "" : "none";
      });
      updateEdges();
    };
    measure();
    scroller.addEventListener("scroll", updateEdges, { passive: true });
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    return () => {
      scroller.removeEventListener("scroll", updateEdges);
      resizeObserver.disconnect();
    };
  }, [updateEdges]);

  const scrollToSlot = (slotIndex: number) => {
    const { scrollPositions } = swipeSlotsRef.current;
    const reachableIndex = Math.min(Math.max(slotIndex, 0), scrollPositions.length - 1);
    scrollerRef.current?.scrollTo({ left: scrollPositions[reachableIndex], behavior: scrollBehavior() });
  };

  const scrollByOneSlot = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scrollToSlot(findNearestSlotIndex(swipeSlotsRef.current.scrollPositions, scroller.scrollLeft) + direction);
  };

  // Tabbing to a card in the middle of a slot would otherwise snap back and hide it.
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.target.matches(":focus-visible")) return;
    const cardIndex = getCards(event.currentTarget).findIndex((card) => card.contains(event.target));
    if (cardIndex >= 0) scrollToSlot(Math.floor(cardIndex / swipeSlotsRef.current.visibleCardCount));
  };

  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number; captured: boolean } | null>(null);
  const suppressNextClickRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      !scrollerRef.current ||
      (event.target as Element).closest?.(dragExcludedTargetSelector)
    )
      return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: scrollerRef.current.scrollLeft, captured: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || !scrollerRef.current) return;
    const deltaX = event.clientX - drag.startX;
    if (!drag.captured) {
      if (Math.abs(deltaX) < dragStartThresholdPx) return;
      drag.captured = true;
      event.currentTarget.setPointerCapture(drag.pointerId);
      setIsDragging(true);
    }
    scrollerRef.current.scrollLeft = drag.startScroll - deltaX;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const scroller = scrollerRef.current;
    dragRef.current = null;
    if (!drag || !drag.captured || !scroller) return;
    setIsDragging(false);
    // The click that follows a real drag must not open the link under the cursor. A cancelled pointer
    // gets no click, so only a release arms the guard (otherwise the next real click would be eaten).
    suppressNextClickRef.current = event.type === "pointerup";
    const deltaX = event.clientX - drag.startX;
    const { scrollPositions } = swipeSlotsRef.current;
    const slotWidth = scrollPositions[1] || scroller.clientWidth;
    const slotsMoved = Math.abs(deltaX) < dragStepThresholdPx ? 0 : Math.max(1, Math.round(Math.abs(deltaX) / slotWidth));
    scrollToSlot(findNearestSlotIndex(scrollPositions, drag.startScroll) + (deltaX < 0 ? slotsMoved : -slotsMoved));
  };
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressNextClickRef.current) return;
    suppressNextClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const policy = homepageSelectedWorkSectionPolicy;

  return (
    <div ref={containerRef} className={policy.scrollerFrameClassName}>
      <div
        ref={scrollerRef}
        id={regionId}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={policy.scrollerClassName}
        data-dragging={isDragging ? "true" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onFocus={onFocus}
        onDragStart={(event) => event.preventDefault()}
        data-test="selected-work-scroller"
      >
        {children}
      </div>
      <div className={policy.scrollControlsRowClassName}>
        <button
          type="button"
          aria-label="Previous project"
          aria-controls={regionId}
          aria-disabled={atStart}
          className={policy.scrollControlButtonClassName}
          onClick={() => {
            if (!atStart) scrollByOneSlot(-1);
          }}
        >
          <TbChevronLeft aria-hidden className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next project"
          aria-controls={regionId}
          aria-disabled={atEnd}
          className={policy.scrollControlButtonClassName}
          onClick={() => {
            if (!atEnd) scrollByOneSlot(1);
          }}
        >
          <TbChevronRight aria-hidden className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
