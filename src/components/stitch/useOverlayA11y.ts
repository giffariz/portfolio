'use client';

import { useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Overlays can overlap; only the last one to close may release page scroll.
let scrollLocks = 0;

// `overflow: hidden` on <html> disables `position: sticky`, so the sticky header
// would slide off-screen behind the overlay. Pin it while the page is locked.
type PinnedHeader = { header: HTMLElement; parent: HTMLElement; paddingTop: string };
let pinnedHeader: PinnedHeader | null = null;

function pinHeader() {
  if (pinnedHeader) return;
  const header = document.querySelector<HTMLElement>('header');
  const parent = header?.parentElement;
  if (!header || !parent || getComputedStyle(header).position !== 'sticky') return;
  const height = header.getBoundingClientRect().height;
  pinnedHeader = { header, parent, paddingTop: parent.style.paddingTop };
  header.style.position = 'fixed';
  header.style.top = '0';
  header.style.left = '0';
  header.style.right = '0';
  parent.style.paddingTop = `${height}px`;
}

function unpinHeader() {
  if (!pinnedHeader) return;
  const { header, parent, paddingTop } = pinnedHeader;
  header.style.position = '';
  header.style.top = '';
  header.style.left = '';
  header.style.right = '';
  parent.style.paddingTop = paddingTop;
  pinnedHeader = null;
}

/**
 * Keeps keyboard focus inside an overlay, locks page scroll while it is open,
 * closes on Escape and returns focus to whatever opened it.
 *
 * Pass `{ lockScroll: false }` for panels that live inside a sticky header:
 * `overflow: hidden` on <html> disables `position: sticky`, which sends the
 * header (and a dropdown inside it) off-screen.
 */
export function useOverlayA11y(
  active: boolean,
  onClose: () => void,
  { lockScroll = true }: { lockScroll?: boolean } = {}
) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!active) return;

    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { body, documentElement } = document;
    if (lockScroll) {
      scrollLocks += 1;
      body.style.overflow = 'hidden';
      documentElement.style.overflow = 'hidden';
      pinHeader();
    }

    const getFocusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (el) => el.offsetWidth > 0 || el.offsetHeight > 0
      );

    const focusTimer = window.setTimeout(() => {
      const preferred = panel?.querySelector<HTMLElement>('[data-autofocus]');
      (preferred ?? getFocusable()[0] ?? panel)?.focus({ preventScroll: true });
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      const insidePanel = panel?.contains(current) ?? false;

      if (event.shiftKey && (!insidePanel || current === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!insidePanel || current === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    let released = false;

    return () => {
      if (released) return;
      released = true;
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      if (lockScroll) {
        scrollLocks = Math.max(0, scrollLocks - 1);
        if (scrollLocks === 0) {
          body.style.overflow = '';
          documentElement.style.overflow = '';
          unpinHeader();
        }
      }
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [active]);

  return panelRef;
}
