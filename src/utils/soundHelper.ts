/**
 * Utility functions to trigger sound effects across the application.
 * Dispatches custom events handled by the centralized SoundSystem component.
 */

export const triggerClickSound = () => {
  const event = new CustomEvent('play-sound', { detail: { type: 'click' } });
  window.dispatchEvent(event);
};

export const triggerHoverSound = () => {
  const event = new CustomEvent('play-sound', { detail: { type: 'hover' } });
  window.dispatchEvent(event);
};
