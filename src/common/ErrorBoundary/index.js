import useContent from "common/useContent";
import { Component } from "react";

import {
  FallbackMessage,
  FallbackTitle,
  FallbackWrapper,
  ReloadButton,
} from "./styled";

const ErrorFallback = () => {
  const { error } = useContent();

  return (
    <FallbackWrapper role="alert">
      <FallbackTitle>{error.title}</FallbackTitle>
      <FallbackMessage>{error.message}</FallbackMessage>
      <ReloadButton
        as="button"
        $variant="primary"
        onClick={() => window.location.reload()}
      >
        {error.reloadLabel}
      </ReloadButton>
    </FallbackWrapper>
  );
};

/**
 * Last-resort crash screen for the App subtree. Must stay a class —
 * getDerivedStateFromError has no hook equivalent. Mounted inside the
 * providers (src/index.js) so the fallback keeps theme tokens and
 * translations; a provider-level crash is a boot failure no boundary
 * inside it could render over anyway.
 */
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Not silenced: an active boundary means the app actually broke — the
    // e2e watchdog failing on this console.error is the intended signal.
    console.error("ErrorBoundary caught:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return <ErrorFallback />;
    return this.props.children;
  }
}

export default ErrorBoundary;
