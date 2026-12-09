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
  side: "left" | "right";
}>;

const heroSceneCardWidth = 236;
const heroSceneCardTopOffset = 72;
const heroScenePerspective = 900;
const heroSceneNarrowStageWidth = 640;

const desktopFocusDepth = 260;
const narrowFocusedCardWidthShare = 0.82;
const narrowConnectorInset = 22;
const cardBobHeight = 6;
const narrowConnectorGap = 14;
const narrowTagRowHeight = 44;
const narrowChipGap = 10;
const desktopTagCorners = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;

function desktopLayout({ stageWidth, stageHeight, stageScale, tagCount }: HeroSceneFocusGeometry) {
  const centerX = stageWidth / 2;
  const centerY = stageHeight / 2;
  const tags = desktopTagCorners.slice(0, tagCount).map(([cornerX, cornerY]): HeroSceneTagPlacement => {
    const pillX = centerX + cornerX * 214 * stageScale;
    return {
      dotX: centerX + cornerX * 118 * stageScale,
      dotY: centerY + cornerY * 72 * stageScale,
      lineEndX: centerX + cornerX * 210 * stageScale,
      lineEndY: centerY + cornerY * 150 * stageScale,
      pillX,
      pillY: centerY + cornerY * 150 * stageScale,
      pillMaxWidth: (cornerX < 0 ? pillX : stageWidth - pillX) - 8,
      pillTranslate: cornerX < 0 ? "-100% -50%" : "0 -50%",
      side: cornerX < 0 ? "left" : "right",
    };
  });
  return { focusDepth: desktopFocusDepth, tags, chipTop: centerY + 128 * stageScale };
}

function narrowLayout({ stageWidth, stageHeight, stageScale, focusedCardHeight, tagCount }: HeroSceneFocusGeometry) {
  const centerX = stageWidth / 2;
  const centerY = stageHeight / 2;
  const pixelsPerCardUnit = (narrowFocusedCardWidthShare * stageWidth) / heroSceneCardWidth;
  const cardHalfWidth = (heroSceneCardWidth / 2) * pixelsPerCardUnit;
  const cardTop = centerY - heroSceneCardTopOffset * pixelsPerCardUnit;
  const cardBottom = centerY + (focusedCardHeight - heroSceneCardTopOffset) * pixelsPerCardUnit;
  const tags = Array.from({ length: tagCount }, (_, tagIndex): HeroSceneTagPlacement => {
    const isLeftColumn = tagIndex % 2 === 0;
    const isAboveCard = tagIndex < 2;
    const columnDirection = isLeftColumn ? -1 : 1;
    const connectorX = centerX + columnDirection * (cardHalfWidth - narrowConnectorInset);
    const cardEdgeY = isAboveCard ? cardTop : cardBottom - cardBobHeight * pixelsPerCardUnit;
    const lineEndY = isAboveCard ? cardTop - narrowConnectorGap : cardBottom + narrowConnectorGap;
    return {
      dotX: connectorX,
      dotY: cardEdgeY,
      lineEndX: connectorX,
      lineEndY,
      pillX: centerX + columnDirection * cardHalfWidth,
      pillY: lineEndY,
      pillMaxWidth: cardHalfWidth - 4,
      pillTranslate: `${isLeftColumn ? "0" : "-100%"} ${isAboveCard ? "-100%" : "0"}`,
      side: isLeftColumn ? "right" : "left",
    };
  });
  return {
    focusDepth: heroScenePerspective * (1 - stageScale / pixelsPerCardUnit),
    tags,
    chipTop: cardBottom + narrowConnectorGap + (tagCount > 2 ? narrowTagRowHeight + narrowChipGap : 0),
  };
}

export function heroSceneFocusLayout(geometry: HeroSceneFocusGeometry) {
  return geometry.stageWidth < heroSceneNarrowStageWidth ? narrowLayout(geometry) : desktopLayout(geometry);
}
