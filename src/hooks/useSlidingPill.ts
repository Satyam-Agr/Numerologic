import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';

export interface PillThumbMetrics {
  x: number;
  width: number;
}

export interface PillTrackGeometry {
  width: number;
  height: number;
  items: PillThumbMetrics[];
  innerLeft: number;
  innerRight: number;
  meanWidth: number;
  dividers: number[];
}

/**
 * Shared measurement & ResizeObserver hook for sliding segmented pills
 * (used by both Pricing's click-only CurrencyToggle and Services' draggable ServiceHighlight).
 */
export function useSlidingPill(
  trackRef: RefObject<HTMLDivElement | null>,
  itemRefs: RefObject<Array<HTMLButtonElement | null>>,
  itemCount: number,
  activeIndex: number,
  isLockedRef?: RefObject<boolean>
) {
  const [thumb, setThumb] = useState<PillThumbMetrics>({ x: 0, width: 0 });
  const [trackSize, setTrackSize] = useState({ width: 0, height: 0 });
  const [ready, setReady] = useState(false);

  const measureGeometry = useCallback((): PillTrackGeometry | null => {
    const track = trackRef.current;
    const refs = itemRefs.current;
    if (!track || !refs) return null;

    const items: PillThumbMetrics[] = [];
    for (let i = 0; i < itemCount; i += 1) {
      const btn = refs[i];
      if (!btn || btn.offsetWidth <= 0) return null;
      items.push({ x: btn.offsetLeft, width: btn.offsetWidth });
    }

    if (items.length === 0) return null;

    const innerLeft = items[0].x;
    const last = items[items.length - 1];
    const innerRight = last.x + last.width;
    const meanWidth = items.reduce((sum, item) => sum + item.width, 0) / items.length;

    const dividers: number[] = [];
    for (let i = 0; i < items.length - 1; i += 1) {
      const centerA = items[i].x + items[i].width / 2;
      const centerB = items[i + 1].x + items[i + 1].width / 2;
      dividers.push((centerA + centerB) / 2);
    }

    return {
      width: track.scrollWidth,
      height: track.clientHeight,
      items,
      innerLeft,
      innerRight,
      meanWidth,
      dividers,
    };
  }, [itemCount, itemRefs, trackRef]);

  const syncToIndex = useCallback(
    (index: number) => {
      const geometry = measureGeometry();
      if (!geometry) return null;
      const target = geometry.items[index];
      if (target && target.width > 0) {
        setTrackSize({ width: geometry.width, height: geometry.height });
        setThumb(target);
        setReady(true);
      }
      return geometry;
    },
    [measureGeometry]
  );

  useLayoutEffect(() => {
    if (!isLockedRef?.current) {
      syncToIndex(activeIndex);
    }
  }, [activeIndex, isLockedRef, syncToIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      if (!isLockedRef?.current) {
        syncToIndex(activeIndex);
      }
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [activeIndex, isLockedRef, syncToIndex, trackRef]);

  return {
    thumb,
    trackSize,
    ready,
    setThumb,
    setTrackSize,
    setReady,
    measureGeometry,
    syncToIndex,
  };
}
