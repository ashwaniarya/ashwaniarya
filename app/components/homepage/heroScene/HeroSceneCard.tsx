"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import type { ResolvedHeroSceneCard } from "@/app/config/portfolioHeroSceneConfiguration";

import styles from "./HeroSceneCard.module.css";

const countingCycleSeconds = 4.8;
const countingRiseSeconds = 2.6;

export function CountingNumber({ from, to, suffix }: Readonly<{ from: number; to: number; suffix: string }>) {
  const counterRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const counter = counterRef.current;
    if (!counter || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let animationFrameId = 0;
    const tick = (now: number) => {
      const riseProgress = Math.min(1, ((now / 1000) % countingCycleSeconds) / countingRiseSeconds);
      const easedProgress = 1 - Math.pow(1 - riseProgress, 3);
      counter.textContent = `${Math.round(from + (to - from) * easedProgress)}${suffix}`;
      animationFrameId = requestAnimationFrame(tick);
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = entry.isIntersecting ? requestAnimationFrame(tick) : 0;
    });
    visibilityObserver.observe(counter);
    return () => {
      visibilityObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [from, to, suffix]);
  return <span ref={counterRef}>{`${to}${suffix}`}</span>;
}

const waveformBarHeights = Array.from({ length: 46 }, (_, barIndex) =>
  Math.round(8 + 46 * Math.abs(Math.sin(barIndex * 0.45)) * (0.4 + 0.6 * Math.abs(Math.cos(barIndex * 1.7)))),
);

function SequencedLine({ order, children }: Readonly<{ order: number; children: ReactNode }>) {
  return (
    <div className={styles.sequencedLine} style={{ animationDelay: `${order * 0.55}s` }}>
      {children}
    </div>
  );
}

function FlippingLabel({ before, after }: Readonly<{ before: string; after: string }>) {
  return (
    <span className={styles.flipFrame}>
      <span className={`${styles.flipBefore} ${styles.flipPill}`}>{before}</span>
      <span className={`${styles.flipAfter} ${styles.flipPill} ${styles.donePill}`}>{after}</span>
    </span>
  );
}

const pipelineStageNames = ["Cluster", "Plan", "Generate", "Filter", "Judge"];
const graphLeafPositions = [[40, 16], [40, 66], [146, 14], [148, 64], [172, 38]];
const cubeFaceTransforms = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];

function CardBody({ card }: Readonly<{ card: ResolvedHeroSceneCard }>) {
  switch (card.cardVariant) {
    case "waveform":
      return (
        <>
          <div className={styles.waveform}>
            {waveformBarHeights.map((barHeight, barIndex) => (
              <span key={barIndex} className={styles.waveformBar} style={{ height: barHeight }} />
            ))}
            <span className={styles.playhead} />
          </div>
          <div className={styles.statusRow}>
            <span className={styles.blinkingDot}>●</span>
            <span>ffmpeg worker</span>
            <span className={styles.progressTrack}><span className={styles.progressFill} /></span>
          </div>
        </>
      );
    case "terminal":
      return (
        <div className={styles.terminal}>
          <SequencedLine order={0}><span className={styles.terminalMuted}>$ mcp connect --role analyst</span></SequencedLine>
          <SequencedLine order={1}><span className={styles.terminalOk}>✓ org scope applied</span></SequencedLine>
          <SequencedLine order={2}><span className={styles.terminalOk}>✓ prisma migrate deploy</span></SequencedLine>
          <SequencedLine order={3}><span className={`${styles.terminalDenied} ${styles.flashing}`}>✗ write denied</span></SequencedLine>
        </div>
      );
    case "invoiceTable":
      return (
        <>
          {["#1042", "#1041", "#1040", "#1039"].map((invoiceNumber, rowIndex) => (
            <div key={invoiceNumber} className={styles.tableRow}>
              <span className={styles.primaryText}>{invoiceNumber}</span>
              <span className={styles.rowBar} />
              {rowIndex === 1 ? <FlippingLabel before="Due" after="Paid" /> : <span className={`${styles.flipPill} ${styles.donePill}`}>Paid</span>}
            </div>
          ))}
        </>
      );
    case "virtualTable":
      return (
        <div className={styles.virtualWindow}>
          <div className={styles.virtualRows}>
            {Array.from({ length: 16 }, (_, rowIndex) => (
              <div key={rowIndex} className={styles.tableRow}>
                <span className={styles.monoText}>{(rowIndex % 8) * 6503 + 1}</span>
                <span className={rowIndex % 3 ? styles.rowBar : styles.rowBarAccent} style={{ width: `${30 + ((rowIndex * 37) % 55)}%` }} />
              </div>
            ))}
          </div>
        </div>
      );
    case "secureLink":
      return (
        <div className={styles.centeredStack}>
          <svg width="22" height="24" viewBox="0 0 22 24">
            <path className={styles.lockShackle} d="M6 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="var(--card-accent)" strokeWidth="2" />
            <rect x="3" y="11" width="16" height="12" rx="2" fill="var(--card-accent)" />
          </svg>
          <div className={styles.urlField}>share.link/k9#e2e…</div>
          <FlippingLabel before="Copy link" after="Copied ✓" />
        </div>
      );
    case "agentChat":
      return (
        <div className={styles.chatStack}>
          <SequencedLine order={0}><span className={styles.outgoingBubble}>Ask Grok, no API key</span></SequencedLine>
          <SequencedLine order={1}>
            <span className={styles.typingDots}><i /><i /><i /></span>
          </SequencedLine>
          <SequencedLine order={2}><span className={styles.incomingBubble}>Done through the MCP tool</span></SequencedLine>
        </div>
      );
    case "poster":
      return (
        <div className={styles.poster} style={{ background: card.posterBackgroundColor }}>
          <span className={styles.posterWord}>{card.posterWord}</span>
          <span className={styles.posterRule} />
          <span className={styles.posterShine} />
        </div>
      );
    case "wireCube":
      return (
        <div className={styles.cubeRow}>
          <div className={styles.cubeViewport}>
            <div className={styles.cube}>
              {cubeFaceTransforms.map((faceTransform) => (
                <span key={faceTransform} className={styles.cubeFace} style={{ transform: `${faceTransform} translateZ(25px)` }} />
              ))}
            </div>
          </div>
          <div>
            <div className={styles.primaryText}>Shader layers</div>
            <div>culled off-screen</div>
          </div>
        </div>
      );
    case "nodeGraph":
      return (
        <>
          <svg viewBox="0 0 184 80" width="184" height="80">
            <g className={styles.flowingEdges} stroke="var(--card-accent)">
              <path d="M92 40L40 16M92 40L40 66M92 40L146 14M92 40L148 64M146 14L172 38" />
            </g>
            <circle className={styles.pulsingNode} cx="92" cy="40" r="9" fill="var(--card-accent)" />
            {graphLeafPositions.map(([leafX, leafY], leafIndex) => (
              <circle key={leafIndex} className={styles.pulsingNode} style={{ animationDelay: `${leafIndex * 0.3}s` }} cx={leafX} cy={leafY} r="5" fill="rgb(var(--color-surface-elevated))" stroke="var(--card-accent)" strokeWidth="1.5" />
            ))}
          </svg>
          <div>ReAct agent planning…</div>
        </>
      );
    case "joinTimer":
      return (
        <>
          <div className={styles.bigNumber}><CountingNumber from={24} to={6} suffix="s" /></div>
          <div>Zoom join time</div>
          <div className={styles.progressTrack}><span className={styles.shrinkingFill} /></div>
        </>
      );
    case "pipelineStages":
      return (
        <div className={styles.pipeline}>
          {pipelineStageNames.map((stageName, stageIndex) => (
            <span key={stageName} className={styles.pipelineStage} style={{ animationDelay: `${stageIndex * 0.6}s` }}>
              {stageName}
            </span>
          ))}
        </div>
      );
  }
}

export function HeroSceneCard({ card, floatDelaySeconds = 0 }: Readonly<{ card: ResolvedHeroSceneCard; floatDelaySeconds?: number }>) {
  const accentStyle = { "--card-accent": card.accentColor, animationDelay: `${-floatDelaySeconds}s` } as CSSProperties;
  return (
    <div className={styles.face} style={accentStyle} data-hero-scene-card-face={card.slug}>
      <div className={styles.titleBar}>
        <i /><i /><i />
        <span>{card.title}</span>
      </div>
      <div className={styles.body}>
        <CardBody card={card} />
      </div>
    </div>
  );
}
