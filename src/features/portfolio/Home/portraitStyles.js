import { spin } from "common/animations";
import styled, { keyframes } from "styled-components";

const portraitPulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  40%,
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
`;

export const PortraitVideo = styled.video`
  position: absolute;
  inset: 0;
  z-index: var(--z-media);
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* No box-shadow here — ProfileImage underneath casts the identical glow;
     a second stack would double the halo intensity. */
  /* Inherits the blob's animated radius while idle (video is paused — the
     re-clip is just paint). During playback .portrait-playing freezes the
     parent animation mid-pose, giving this an effectively static clip —
     which keeps the media pipeline fed on low-end Android (verified). */
  border-radius: inherit;
  will-change: transform, opacity;
  border: 1px solid var(--color-primary);
  cursor: pointer;
  /* The theme-matched ProfileImage stays the portrait's face while idle;
     the clip fades in only for playback, then melts back to the still. */
  opacity: ${(p) => (p.$active ? 1 : 0)};
  pointer-events: ${(p) => (p.$active ? "auto" : "none")};
  transition: opacity 0.35s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const PortraitCaption = styled.p`
  position: absolute;
  top: calc(100% + var(--spacing-md));
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-float);
  width: max-content;
  max-width: 320px;
  margin: 0;
  padding: var(--spacing-xs) var(--spacing-md);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(var(--color-surface-rgb), 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: var(--color-text-primary);
  font-size: 0.8rem;
  line-height: 1.4;
  text-align: center;
  pointer-events: none;
  opacity: 1;
  transition:
    opacity 0.5s ease,
    transform 0.5s ease;

  ${(p) => p.$fading && `opacity: 0; transform: translateX(-50%) translateY(6px);`}

  /* Speech-bubble tail pointing up at the portrait */
  &::before {
    content: "";
    position: absolute;
    top: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    width: 10px;
    height: 10px;
    background: rgba(var(--color-surface-rgb), 0.85);
    border-left: 1px solid var(--color-border);
    border-top: 1px solid var(--color-border);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const PortraitPlayButton = styled.button`
  position: absolute;
  right: var(--spacing-sm);
  bottom: var(--spacing-sm);
  z-index: var(--z-float);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: rgba(var(--color-surface-rgb), 0.85);
  color: var(--color-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);

  &::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 2px solid rgba(var(--color-primary-rgb), 0.6);
    animation: ${portraitPulse} 6s ease-out infinite;
    pointer-events: none;
  }

  &:hover {
    background: var(--color-primary);
    border-color: var(--color-primary);
    color: var(--color-on-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: wait;
  }

  svg {
    width: 14px;
    height: 14px;
    margin-left: 2px;
  }

  .spinner {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid var(--color-border);
    border-top-color: var(--color-primary);
    animation: ${spin} 0.8s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      opacity: 0;
    }

    .spinner {
      animation-duration: 1.6s;
    }
  }
`;

// Same corner control as PortraitPlayButton, minus the attention pulse and
// the play-glyph's optical margin — WCAG 2.2.2 needs a visible, keyboard-
// reachable stop while the greeting plays.
export const PortraitStopButton = styled(PortraitPlayButton)`
  &::after {
    content: none;
  }

  svg {
    margin-left: 0;
  }
`;
