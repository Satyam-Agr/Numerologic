import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent as ReactPointerEvent, TransitionEvent } from 'react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SERVICE_HIGHLIGHTS } from '@/data/servicesData';
import { useSlidingPill } from '@/hooks/useSlidingPill';
import type { PillThumbMetrics, PillTrackGeometry } from '@/hooks/useSlidingPill';
import type { ServiceSlug } from '@/types';
import { prefersReducedMotion } from '@/utils/dom';

interface ServiceHighlightProps {
  selectedSlug: ServiceSlug;
  onSelect: (slug: ServiceSlug) => void;
}

interface DragState {
  pointerId: number;
  startClientX: number;
  isDragging: boolean;
  grabRatio: number;
  dragWidth: number;
  originIndex: number;
  minX: number;
  maxX: number;
  currentX: number;
  geometry: PillTrackGeometry;
}

const DRAG_THRESHOLD_PX = 5;
const DRAG_WIDTH_RATIO = 0.95;
const SETTLE_FALLBACK_MS = 350;

/**
 * Resolves which of the N tab regions `sliderCenter` falls into using the
 * N - 1 precomputed divider points (midpoints between adjacent tab centers).
 */
function resolveRegionIndex(sliderCenter: number, dividers: readonly number[]): number {
  for (let i = 0; i < dividers.length; i += 1) {
    if (sliderCenter < dividers[i]) {
      return i;
    }
  }
  return dividers.length;
}

export function ServiceHighlight({ selectedSlug, onSelect }: ServiceHighlightProps) {
  const baseId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragRef = useRef<DragState | null>(null);
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const pendingCommitRef = useRef<{ slug: ServiceSlug; timerId: number | null } | null>(null);

  const selectedIndex = Math.max(
    0,
    SERVICE_HIGHLIGHTS.findIndex((item) => item.slug === selectedSlug)
  );

  // `visualIndex` holds the target tab when settled or settling after click/release
  const [visualIndex, setVisualIndex] = useState(selectedIndex);
  const [isDragging, setIsDragging] = useState(false);

  const {
    thumb,
    trackSize,
    ready: thumbReady,
    setThumb,
    setTrackSize,
    setReady: setThumbReady,
    measureGeometry,
    syncToIndex,
  } = useSlidingPill(
    trackRef,
    tabRefs,
    SERVICE_HIGHLIGHTS.length,
    visualIndex,
    isDraggingRef
  );

  // Sync visual index if parent changes `selectedSlug` externally (e.g. URL param)
  useEffect(() => {
    if (!dragRef.current && !pendingCommitRef.current) {
      setVisualIndex(selectedIndex);
      syncToIndex(selectedIndex);
    }
  }, [selectedIndex, syncToIndex]);

  useEffect(() => {
    return () => {
      if (pendingCommitRef.current?.timerId !== null && pendingCommitRef.current) {
        window.clearTimeout(pendingCommitRef.current.timerId);
      }
    };
  }, []);

  const flushPendingCommit = useCallback(() => {
    const pending = pendingCommitRef.current;
    if (!pending) return;
    if (pending.timerId !== null) {
      window.clearTimeout(pending.timerId);
    }
    pendingCommitRef.current = null;
    onSelect(pending.slug);
  }, [onSelect]);

  const settleToIndex = useCallback(
    (
      targetIndex: number,
      {
        immediate = false,
        focusTab = false,
        fromThumb,
      }: { immediate?: boolean; focusTab?: boolean; fromThumb?: PillThumbMetrics } = {}
    ) => {
      const targetItem = SERVICE_HIGHLIGHTS[targetIndex];
      if (!targetItem) return;

      if (pendingCommitRef.current?.timerId !== null && pendingCommitRef.current) {
        window.clearTimeout(pendingCommitRef.current.timerId);
      }
      pendingCommitRef.current = null;

      const geometry = measureGeometry();
      const targetMetric = geometry?.items[targetIndex];

      setVisualIndex(targetIndex);
      if (geometry && targetMetric && targetMetric.width > 0) {
        setTrackSize({ width: geometry.width, height: geometry.height });
        setThumb(targetMetric);
        setThumbReady(true);
      }

      const btn = tabRefs.current[targetIndex];
      if (btn) {
        if (focusTab) btn.focus();
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }

      if (targetItem.slug === selectedSlug) return;

      const currentRefThumb = fromThumb ?? thumb;
      const alreadyAtTarget =
        targetMetric &&
        Math.abs(currentRefThumb.x - targetMetric.x) < 1 &&
        Math.abs(currentRefThumb.width - targetMetric.width) < 1;

      if (immediate || prefersReducedMotion() || alreadyAtTarget) {
        onSelect(targetItem.slug);
        return;
      }

      const timerId = window.setTimeout(() => {
        flushPendingCommit();
      }, SETTLE_FALLBACK_MS);

      pendingCommitRef.current = {
        slug: targetItem.slug,
        timerId,
      };
    },
    [
      flushPendingCommit,
      measureGeometry,
      onSelect,
      selectedSlug,
      setThumb,
      setThumbReady,
      setTrackSize,
      thumb,
    ]
  );

  const handleThumbTransitionEnd = (event: TransitionEvent<HTMLSpanElement>) => {
    if (event.target !== thumbRef.current) return;
    if (event.propertyName === 'transform') {
      flushPendingCommit();
    }
  };

  const handleTrackPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const track = trackRef.current;
    if (!track) return;

    const geometry = measureGeometry();
    if (!geometry) return;

    const trackRect = track.getBoundingClientRect();
    const pointerXInTrack = event.clientX - trackRect.left + track.scrollLeft;
    const currentThumb =
      thumb.width > 0 ? thumb : geometry.items[visualIndex] ?? geometry.items[0];

    const isInsideThumb =
      pointerXInTrack >= currentThumb.x &&
      pointerXInTrack <= currentThumb.x + currentThumb.width;

    // Maintain proportional grab point so contracting to 95% mean width stays centered on the cursor
    const grabRatio =
      isInsideThumb && currentThumb.width > 0
        ? (pointerXInTrack - currentThumb.x) / currentThumb.width
        : 0.5;

    const dragWidth = geometry.meanWidth * DRAG_WIDTH_RATIO;
    const minX = geometry.innerLeft;
    const maxX = Math.max(minX, geometry.innerRight - dragWidth);

    dragRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      isDragging: false,
      grabRatio,
      dragWidth,
      originIndex: visualIndex,
      minX,
      maxX,
      currentX: currentThumb.x,
      geometry,
    };
  };

  const handleTrackPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startClientX;

    if (!drag.isDragging) {
      if (Math.abs(deltaX) < DRAG_THRESHOLD_PX) return;
      drag.isDragging = true;
      isDraggingRef.current = true;
      suppressClickRef.current = true;
      setIsDragging(true);
      track.setPointerCapture(event.pointerId);
    }

    const trackRect = track.getBoundingClientRect();
    const pointerXInTrack = event.clientX - trackRect.left + track.scrollLeft;

    // Free, continuous liquid scrubbing: constant 95%-mean width, zero mid-drag detents
    const rawX = pointerXInTrack - drag.grabRatio * drag.dragWidth;
    const clampedX = Math.max(drag.minX, Math.min(drag.maxX, rawX));
    drag.currentX = clampedX;

    setThumb({ x: clampedX, width: drag.dragWidth });
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const wasDragging = drag.isDragging;
    dragRef.current = null;
    isDraggingRef.current = false;

    if (wasDragging && track?.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }

    if (wasDragging) {
      setIsDragging(false);

      // Compute final target region directly from the slider's true center at release
      const sliderCenter = drag.currentX + drag.dragWidth / 2;
      const targetIndex = cancelled
        ? drag.originIndex
        : resolveRegionIndex(sliderCenter, drag.geometry.dividers);

      settleToIndex(targetIndex, {
        immediate: cancelled,
        fromThumb: { x: drag.currentX, width: drag.dragWidth },
      });

      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
  };

  const handleTabClick = (index: number) => {
    if (suppressClickRef.current) return;
    settleToIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = SERVICE_HIGHLIGHTS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = index === last ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = index === 0 ? last : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = last;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      settleToIndex(nextIndex, { immediate: true, focusTab: true });
    }
  };

  return (
    <section
      className="services-highlight-stage"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="services-highlight-stage__inner">
        <header className="services-highlight-stage__head scroll-reveal">
          <div>
            <p className="services-highlight-stage__kicker">
              AT A GLANCE · FOUR CORE DISCIPLINES
            </p>
            <h2 id={`${baseId}-heading`} className="services-highlight-stage__title">
              Service <em>Highlights</em>
            </h2>
          </div>

          <div
            ref={trackRef}
            className={`service-pill-track${thumbReady ? ' is-ready' : ''}${
              isDragging ? ' is-dragging' : ''
            }`}
            role="tablist"
            aria-label="Service highlights — click or drag slider to switch"
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={(event) => finishDrag(event, false)}
            onPointerCancel={(event) => finishDrag(event, true)}
          >
            {/* Base interactive tab buttons (inactive colors; focus rings stay unclipped) */}
            {SERVICE_HIGHLIGHTS.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.slug}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.slug}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className="service-pill-tab"
                  onClick={() => handleTabClick(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span className="service-pill-tab__num" aria-hidden="true">
                    {item.indexLabel}
                  </span>
                  <span className="service-pill-tab__label">{item.shortLabel}</span>
                </button>
              );
            })}

            {/* Sliding pill window containing a counter-translated active-color text mirror.
                Overflow clipping ensures ONLY characters physically inside the slider are highlighted. */}
            <span
              ref={thumbRef}
              className={`service-pill-thumb${thumbReady ? ' is-ready' : ''}${
                isDragging ? ' is-dragging' : ''
              }`}
              aria-hidden="true"
              style={{
                width: thumbReady ? `${thumb.width}px` : undefined,
                transform: thumbReady ? `translate3d(${thumb.x}px, 0, 0)` : undefined,
              }}
              onTransitionEnd={handleThumbTransitionEnd}
            >
              <span
                className={`service-pill-overlay${isDragging ? ' is-dragging' : ''}`}
                style={{
                  width: thumbReady ? `${trackSize.width}px` : undefined,
                  height: thumbReady ? `${trackSize.height}px` : undefined,
                  transform: thumbReady ? `translate3d(${-thumb.x}px, 0, 0)` : undefined,
                }}
              >
                {SERVICE_HIGHLIGHTS.map((item) => (
                  <span key={item.slug} className="service-pill-overlay__item">
                    <span className="service-pill-overlay__num">{item.indexLabel}</span>
                    <span className="service-pill-overlay__label">{item.shortLabel}</span>
                  </span>
                ))}
              </span>
            </span>
          </div>
        </header>

        <div className="service-highlight-stack scroll-reveal">
          {SERVICE_HIGHLIGHTS.map((item, index) => {
            const isSelected = index === selectedIndex;
            const tabId = `${baseId}-tab-${item.slug}`;

            return (
              <div
                key={item.slug}
                role={isSelected ? 'tabpanel' : undefined}
                aria-labelledby={isSelected ? tabId : undefined}
                aria-hidden={!isSelected}
                inert={!isSelected}
                className={`service-highlight-panel${isSelected ? ' is-active' : ' is-inactive'}`}
              >
                <SpotlightCard
                  watermark={item.indexLabel}
                  badgeText={item.indexLabel}
                  kicker={`CORE DISCIPLINE ${item.indexLabel} OF 04`}
                  title={item.title}
                  tagline={item.tagline}
                  className="service-highlight-card"
                  footer={
                    <>
                      <a href={`#${item.slug}`} className="service-highlight-card__jump">
                        READ FULL CHAPTER &nbsp;<span aria-hidden="true">&darr;</span>
                      </a>

                      <Link
                        to={`/?service=${encodeURIComponent(item.bookingValue)}#booking`}
                        viewTransition
                        className="service-highlight-card__cta"
                      >
                        BOOK A CONSULTATION &nbsp;<span aria-hidden="true">&rarr;</span>
                      </Link>
                    </>
                  }
                >
                  <p className="service-highlight-card__overview">{item.overview}</p>

                  <div className="service-highlight-card__pillars">
                    {item.highlights.map((pillar) => (
                      <div key={pillar.heading} className="service-highlight-pillar">
                        <span className="service-highlight-pillar__label">{pillar.label}</span>
                        <h4 className="service-highlight-pillar__heading">{pillar.heading}</h4>
                        <p className="service-highlight-pillar__detail">{pillar.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="service-highlight-card__meta">
                    <span className="service-highlight-card__meta-label">IDEAL FOR</span>
                    <ul className="service-highlight-card__tags">
                      {item.idealFor.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
