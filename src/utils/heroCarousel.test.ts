import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSlideCounter,
  getNextSlideIndex,
  getPrevSlideIndex,
  shouldTriggerEnquiryPopup,
} from './heroCarousel';

test('carousel navigation wraps cleanly forward and backward', () => {
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getPrevSlideIndex(0, 4), 3);
  assert.equal(getPrevSlideIndex(2, 4), 1);
  assert.equal(formatSlideCounter(0, 4), '01 / 04');
  assert.equal(formatSlideCounter(3, 4), '04 / 04');
});

test('enquiry popup eligibility triggers at most once and respects open, submitted, muted, and contact focus states', () => {
  assert.equal(
    shouldTriggerEnquiryPopup({
      isOpen: false,
      isSubmitted: false,
      isMuted: false,
      hasShownOnce: false,
      isInteractingWithContact: false,
    }),
    true
  );

  assert.equal(
    shouldTriggerEnquiryPopup({
      isOpen: false,
      isSubmitted: false,
      isMuted: false,
      hasShownOnce: true,
      isInteractingWithContact: false,
    }),
    false
  );

  assert.equal(
    shouldTriggerEnquiryPopup({
      isOpen: true,
      isSubmitted: false,
      isMuted: false,
      hasShownOnce: false,
      isInteractingWithContact: false,
    }),
    false
  );

  assert.equal(
    shouldTriggerEnquiryPopup({
      isOpen: false,
      isSubmitted: true,
      isMuted: false,
      hasShownOnce: false,
      isInteractingWithContact: false,
    }),
    false
  );

  assert.equal(
    shouldTriggerEnquiryPopup({
      isOpen: false,
      isSubmitted: false,
      isMuted: true,
      hasShownOnce: false,
      isInteractingWithContact: false,
    }),
    false
  );

  assert.equal(
    shouldTriggerEnquiryPopup({
      isOpen: false,
      isSubmitted: false,
      isMuted: false,
      hasShownOnce: false,
      isInteractingWithContact: true,
    }),
    false
  );
});
