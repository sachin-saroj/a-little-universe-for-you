import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { GiftContent, MemoryItem } from '../content/gift';
import { ButterflyMotif } from '../components/art/ButterflyMotif';
import { MemoryMedia } from '../components/art/Vignettes';

interface Act4DiaryProps {
  content: GiftContent;
  reducedMotion: boolean;
  resetToken: number;
  onPaperFoley: () => void;
}

type BookUnit =
  | { kind: 'cover'; id: string }
  | { kind: 'memory'; id: string; memory: MemoryItem; pageNumber: number }
  | { kind: 'pocket'; id: string };

function useIsWideSpread(): boolean {
  const [wide, setWide] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 820 : true,
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 820px)');
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return wide;
}

/**
 * Act IV — Clothbound hardcover diary with genuine physical 3D spine page-turn leaf overlay.
 * - Real flipping paper leaf rotates around the center spine (backface-visibility hidden,
 *   dynamic bending highlight & travelling shadow) without duplicating accessible DOM nodes.
 * - Single clean navigation bar, resize-safe logical index, directional swipe only,
 *   and back-cover notes pocket with visible peeking slips.
 */
export const Act4Diary: React.FC<Act4DiaryProps> = ({
  content,
  reducedMotion,
  resetToken,
  onPaperFoley,
}) => {
  const isWide = useIsWideSpread();
  const slips = content.littleThings.slips;

  const units = useMemo<BookUnit[]>(() => {
    const list: BookUnit[] = [{ kind: 'cover', id: 'diary-cover' }];
    content.diary.memories.forEach((memory, idx) => {
      list.push({
        kind: 'memory',
        id: memory.id,
        memory,
        pageNumber: idx + 1,
      });
    });
    list.push({ kind: 'pocket', id: 'back-cover-pocket' });
    return list;
  }, [content.diary.memories]);

  const [activeUnitIndex, setActiveUnitIndex] = useState(0);
  const [turnAnim, setTurnAnim] = useState<{ dir: 'next' | 'prev'; id: number } | null>(null);
  const [drawnSlipIndex, setDrawnSlipIndex] = useState<number>(-1);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const turnTimerRef = useRef<number | null>(null);
  const turnCounterRef = useRef(0);

  useEffect(() => {
    setActiveUnitIndex(0);
    setTurnAnim(null);
    setDrawnSlipIndex(-1);
  }, [resetToken]);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current !== null) window.clearTimeout(turnTimerRef.current);
    };
  }, []);

  const spreadRanges = useMemo(() => {
    if (!isWide) return units.map((_, idx) => ({ start: idx, end: idx }));
    const ranges: Array<{ start: number; end: number }> = [{ start: 0, end: 0 }];
    for (let i = 1; i < units.length; i += 2) {
      ranges.push({ start: i, end: Math.min(i + 1, units.length - 1) });
    }
    return ranges;
  }, [isWide, units]);

  const currentRangeIdx = Math.max(
    0,
    spreadRanges.findIndex((r) => activeUnitIndex >= r.start && activeUnitIndex <= r.end),
  );
  const currentRange = spreadRanges[currentRangeIdx] ?? { start: 0, end: 0 };
  const visibleUnits = units.slice(currentRange.start, currentRange.end + 1);
  const canPrev = currentRangeIdx > 0;
  const canNext = currentRangeIdx < spreadRanges.length - 1;

  const triggerTurn = (direction: 'next' | 'prev', targetIdx: number) => {
    onPaperFoley();
    if (reducedMotion) {
      setActiveUnitIndex(targetIdx);
      setTurnAnim(null);
      return;
    }
    turnCounterRef.current += 1;
    setTurnAnim({ dir: direction, id: turnCounterRef.current });
    // Swap logical content right as the physical paper leaf crosses 90° (~290ms)
    if (turnTimerRef.current !== null) window.clearTimeout(turnTimerRef.current);
    window.setTimeout(() => {
      setActiveUnitIndex(targetIdx);
    }, 220);
    turnTimerRef.current = window.setTimeout(() => {
      setTurnAnim(null);
    }, 660);
  };

  const goPrev = () => {
    if (!canPrev || turnAnim) return;
    const prev = spreadRanges[currentRangeIdx - 1];
    if (prev) triggerTurn('prev', prev.start);
  };

  const goNext = () => {
    if (!canNext || turnAnim) return;
    const next = spreadRanges[currentRangeIdx + 1];
    if (next) triggerTurn('next', next.start);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const t = event.touches[0];
    if (t) pointerStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    const t = event.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const activeSlip =
    drawnSlipIndex >= 0 && drawnSlipIndex < slips.length ? slips[drawnSlipIndex] : null;
  const firstPreviewSlip = slips[0];

  const handlePullSlip = () => {
    if (slips.length === 0) return;
    onPaperFoley();
    setDrawnSlipIndex((prev) => (prev + 1 >= slips.length ? -1 : prev + 1));
  };

  return (
    <section id="scene-diary" className="act act-diary" aria-label="Clothbound memory diary">
      <div
        className="diary-table-wrap"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        data-testid="diary-book"
      >
        <div
          className={`cloth-book ${visibleUnits.length === 2 ? 'is-spread' : 'is-single'} ${
            turnAnim ? `is-turning-${turnAnim.dir}` : ''
          }`}
        >
          <span className="cloth-ribbon-tail" aria-hidden="true" />
          {visibleUnits.length === 2 ? <div className="cloth-spine-shadow" aria-hidden="true" /> : null}

          {/* Dedicated physical 3D flipping paper leaf overlay (purely visual, aria-hidden) */}
          {turnAnim ? (
            <div
              key={turnAnim.id}
              className={`turning-leaf leaf-${turnAnim.dir}`}
              aria-hidden="true"
              data-testid="turning-leaf"
            >
              <div className="leaf-face leaf-front" />
              <div className="leaf-face leaf-back" />
            </div>
          ) : null}

          {visibleUnits.map((unit) => {
            if (unit.kind === 'cover') {
              return (
                <div key={unit.id} className="cloth-cover-face" data-testid="diary-cover">
                  <div className="cloth-cover-stitch" aria-hidden="true" />
                  <h2 className="cloth-cover-title">{content.diary.coverTitle}</h2>
                  <p className="cloth-cover-sub">{content.diary.coverSubtitle}</p>
                  <div className="cloth-cover-butterfly" aria-hidden="true">
                    <ButterflyMotif variant="pressed" size={50} />
                  </div>
                  <button
                    type="button"
                    className="cover-open-tab"
                    onClick={goNext}
                    disabled={!canNext}
                    data-testid="open-diary-btn"
                  >
                    {content.diary.bookmarkText}
                  </button>
                </div>
              );
            }

            if (unit.kind === 'pocket') {
              return (
                <div
                  key={unit.id}
                  id="scene-little-things"
                  className="diary-paper-page back-cover-pocket-page"
                  data-testid="diary-pocket-page"
                >
                  <h3 className="pocket-page-heading">{content.littleThings.heading}</h3>

                  <div className="inside-pocket-stack">
                    {activeSlip ? (
                      <article
                        key={activeSlip.id}
                        className="pulled-slip-card"
                        aria-live="polite"
                        data-testid="active-slip"
                      >
                        <p className="pulled-slip-text">{activeSlip.text}</p>
                        {activeSlip.footnote ? (
                          <p className="pulled-slip-foot">{activeSlip.footnote}</p>
                        ) : null}
                      </article>
                    ) : (
                      <div className="peeking-slips-group" aria-hidden="true">
                        <div className="peek-slip peek-back" />
                        <div className="peek-slip peek-mid" />
                        <div className="peek-slip peek-front">
                          {firstPreviewSlip ? (
                            <span className="peek-fragment">{firstPreviewSlip.text}</span>
                          ) : null}
                        </div>
                      </div>
                    )}

                    <div className="inside-pocket-lip">
                      <span className="pocket-lip-meta">
                        {activeSlip
                          ? `${drawnSlipIndex + 1} of ${slips.length}`
                          : `${slips.length} notes tucked inside`}
                      </span>
                      <button
                        type="button"
                        className="cover-open-tab"
                        onClick={handlePullSlip}
                        data-testid="draw-slip-btn"
                      >
                        {activeSlip
                          ? drawnSlipIndex + 1 < slips.length
                            ? 'Next note'
                            : 'Tuck back'
                          : content.littleThings.pocketLabel}
                      </button>
                    </div>
                  </div>

                  <a href="#scene-dusk" className="quiet-text-link pocket-onward-link">
                    To the evening lake ↓
                  </a>
                </div>
              );
            }

            const mem = unit.memory;
            const layoutClass = `memory-layout-${mem.layout ?? 'landscape-left'}`;
            return (
              <article
                key={unit.id}
                className={`diary-paper-page ${layoutClass}`}
                data-testid={`diary-memory-${mem.id}`}
              >
                <div className="diary-art-slot">
                  {mem.layout === 'receipt-tucked' ? (
                    <div className="tucked-cafe-receipt" aria-hidden="true">
                      <span className="receipt-line" />
                      <span className="receipt-line short" />
                      <span className="receipt-line" />
                    </div>
                  ) : null}
                  <span className="masking-tape diary-tape" aria-hidden="true" />
                  <MemoryMedia
                    artwork={mem.artwork}
                    photo={mem.photo}
                    mobilePhoto={mem.mobilePhoto}
                    focalPoint={mem.focalPoint}
                    alt={mem.alt}
                    className="diary-print-img"
                  />
                </div>
                <p className="diary-print-caption">{mem.caption}</p>

                <div className="diary-text-slot">
                  {mem.date ? <p className="diary-item-date">{mem.date}</p> : null}
                  <h3 className="diary-item-title">{mem.title}</h3>
                  <p className="diary-item-prose">{mem.story}</p>
                  {mem.note ? <p className="diary-pencil-note">{mem.note}</p> : null}
                </div>

                <span className="diary-folio-num" aria-hidden="true">
                  {String(unit.pageNumber).padStart(2, '0')}
                </span>
              </article>
            );
          })}
        </div>
        <div className="cloth-page-block" aria-hidden="true" />

        <nav className="diary-single-nav" aria-label="Diary pages">
          <button
            type="button"
            className="quiet-text-link"
            onClick={goPrev}
            disabled={!canPrev}
            data-testid="diary-prev-btn"
          >
            ← Previous
          </button>
          <span className="diary-page-label" aria-live="polite" data-testid="diary-status">
            {currentRange.start === 0
              ? 'Cover'
              : `${currentRange.start}${currentRange.end > currentRange.start ? `–${currentRange.end}` : ''} / ${units.length - 1}`}
          </span>
          <button
            type="button"
            className="quiet-text-link"
            onClick={goNext}
            disabled={!canNext}
            data-testid="diary-next-btn"
          >
            Next →
          </button>
        </nav>
      </div>
    </section>
  );
};
