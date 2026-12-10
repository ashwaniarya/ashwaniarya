type HeroSceneFocusGeometry = Readonly<{
  stageWidth: number;
  stageHeight: number;
  stageScale: number;
  focusedCardHeight: number;
  tagCount: number;
}>;

type HeroSceneTagPlacement = Readonly<{
  dotX: number;
  dotY: number;
  lineEndX: number;
  lineEndY: number;
  pillX: number;
  pillY: number;
  pillMaxWidth: number;
  pillTranslate: string;
}>;

const heroSceneCardWidth = 236;
const heroSceneCardHalfWidth = heroSceneCardWidth / 2;
const heroSceneCardTopOffset = 72;
const heroScenePerspective = 900;
const cardBobHeight = 6;
const viewportMargin = 8;

const desktopFocusDepth = 260;
// Widest feature chip ("Live video on SSR storefronts") on one line, plus margin.
const desktopTagRoom = 224;
const desktopConnectorReach = 56;
const desktopConnectorRise = 40;
const desktopEdgeDotInset = 24;
const desktopNameChipGap = 16;
const desktopTagCorners = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;

const narrowFocusedCardWidthShare = 0.82;
const narrowFocusedCardMaxWidth = 360;
const narrowConnectorInset = 22;
const narrowConnectorGap = 14;
const narrowTagRowHeight = 34;
const narrowColumnClearance = 10;

function desktopLayout({ stageWidth, stageHeight, stageScale, focusedCardHeight, tagCount }: HeroSceneFocusGeometry) {
  const centerX = stageWidth / 2;
  const centerY = stageHeight / 2;
  const connectorReach = desktopConnectorReach * stageScale;
  const cardScale = Math.min(
    (stageScale * heroScenePerspective) / (heroScenePerspective - desktopFocusDepth),
    (centerX - connectorReach - desktopTagRoom) / heroSceneCardHalfWidth,
  );
  // The card would have to sink behind the scene to leave room for side chips: stack them instead.
  if (cardScale < stageScale) return null;
  const cardHalfWidth = heroSceneCardHalfWidth * cardScale;
  const cardTop = centerY - heroSceneCardTopOffset * cardScale;
  const cardBottom = centerY + (focusedCardHeight - heroSceneCardTopOffset) * cardScale;
  const tags = desktopTagCorners.slice(0, tagCount).map(([cornerX, cornerY]): HeroSceneTagPlacement => {
    const dotY = cornerY < 0 ? cardTop + desktopEdgeDotInset * cardScale : cardBottom - desktopEdgeDotInset * cardScale;
    const pillX = centerX + cornerX * (cardHalfWidth + connectorReach);
    const pillY = dotY + cornerY * desktopConnectorRise * stageScale;
    return {
      dotX: centerX + cornerX * cardHalfWidth,
      dotY,
      lineEndX: pillX,
      lineEndY: pillY,
      pillX,
      pillY,
      pillMaxWidth: (cornerX < 0 ? pillX : stageWidth - pillX) - viewportMargin,
      pillTranslate: cornerX < 0 ? "-100% -50%" : "0 -50%",
    };
  });
  return {
    focusDepth: heroScenePerspective * (1 - stageScale / cardScale),
    tags,
    chipTop: cardBottom + desktopNameChipGap * stageScale,
  };
}

function narrowLayout({ stageWidth, stageHeight, stageScale, focusedCardHeight, tagCount }: HeroSceneFocusGeometry) {
  const centerX = stageWidth / 2;
  const centerY = stageHeight / 2;
  const pixelsPerCardUnit =
    Math.min(narrowFocusedCardWidthShare * stageWidth, narrowFocusedCardMaxWidth) / heroSceneCardWidth;
  const cardHalfWidth = heroSceneCardHalfWidth * pixelsPerCardUnit;
  const cardTop = centerY - heroSceneCardTopOffset * pixelsPerCardUnit;
  const cardBottom = centerY + (focusedCardHeight - heroSceneCardTopOffset) * pixelsPerCardUnit;
  // Left chips sit on the row next to the card, right chips one row out, so no line crosses a chip.
  const tags = Array.from({ length: tagCount }, (_, tagIndex): HeroSceneTagPlacement => {
    const isLeftColumn = tagIndex % 2 === 0;
    const isAboveCard = tagIndex < 2;
    const rowOffset = (isLeftColumn ? 0 : 1) * narrowTagRowHeight;
    const columnDirection = isLeftColumn ? -1 : 1;
    const connectorX = centerX + columnDirection * (cardHalfWidth - narrowConnectorInset);
    const cardEdgeY = isAboveCard ? cardTop : cardBottom - cardBobHeight * pixelsPerCardUnit;
    const lineEndY = isAboveCard
      ? cardTop - narrowConnectorGap - rowOffset
      : cardBottom + narrowConnectorGap + rowOffset;
    return {
      dotX: connectorX,
      dotY: cardEdgeY,
      lineEndX: connectorX,
      lineEndY,
      pillX: centerX + columnDirection * cardHalfWidth,
      pillY: lineEndY,
      pillMaxWidth: 2 * (cardHalfWidth - narrowConnectorInset) - narrowColumnClearance,
      pillTranslate: `${isLeftColumn ? "0" : "-100%"} ${isAboveCard ? "-100%" : "0"}`,
    };
  });
  const tagRowsBelowCard = Math.min(2, Math.max(0, tagCount - 2));
  return {
    focusDepth: heroScenePerspective * (1 - stageScale / pixelsPerCardUnit),
    tags,
    chipTop: cardBottom + narrowConnectorGap + tagRowsBelowCard * narrowTagRowHeight,
  };
}

export function heroSceneFocusLayout(geometry: HeroSceneFocusGeometry) {
  return desktopLayout(geometry) ?? narrowLayout(geometry);
}
