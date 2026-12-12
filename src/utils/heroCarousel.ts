export function getNextSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1 + total) % total;
}

export function getPrevSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current - 1 + total) % total;
}

export function formatSlideCounter(index: number, total: number): string {
  const safeTotal = Math.max(total, 1);
  const safeCurrent = Math.min(Math.max(index + 1, 1), safeTotal);
  return `${String(safeCurrent).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export interface EnquiryPopupScheduleState {
  isOpen: boolean;
  isSubmitted: boolean;
  isMuted: boolean;
  hasShownOnce?: boolean;
  isInteractingWithContact: boolean;
}

export function shouldTriggerEnquiryPopup(state: EnquiryPopupScheduleState): boolean {
  if (state.hasShownOnce) return false;
  if (state.isOpen) return false;
  if (state.isSubmitted) return false;
  if (state.isMuted) return false;
  if (state.isInteractingWithContact) return false;
  return true;
}
