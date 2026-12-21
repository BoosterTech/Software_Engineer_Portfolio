import {
  domMax,
  LazyMotion,
  MotionConfig,
  MotionGlobalConfig,
} from "framer-motion";
import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "styled-components";

import App from "./App";
import ErrorBoundary from "./common/ErrorBoundary";
import { LanguageProvider } from "./common/LanguageProvider";
import { ThemeModeProvider } from "./common/ThemeModeProvider";
import { GlobalStyles } from "./GlobalStyles";
import { themes } from "./themes";

// E2E determinism: fm springs are JS/rAF-driven, so document.getAnimations()
// can't see them — axe was sampling accent text mid-fade as a blended color
// (verified contrast flakes on webkit CI). skipAnimations jumps every fm
// animation to its end state. navigator.webdriver is set by Playwright in
// both engines and never by real users.
if (navigator.webdriver) MotionGlobalConfig.skipAnimations = true;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <ThemeModeProvider>
        <ThemeProvider theme={themes}>
          <GlobalStyles />
          {/* Static domMax: the lib is statically imported app-wide anyway,
              so an async features() thunk splits nothing (rolldown warns
              INEFFECTIVE_DYNAMIC_IMPORT). `strict` turns the m.*-only
              convention into a dev-time error instead of a silent regression. */}
          <LazyMotion features={domMax} strict>
            {/* reducedMotion="user" honors the OS preference app-wide —
                transform/layout animations go instant for reduced-motion
                users (covers every m.* consumer, not per-component). */}
            <MotionConfig reducedMotion="user">
              <ErrorBoundary>
                <App />
              </ErrorBoundary>
            </MotionConfig>
          </LazyMotion>
        </ThemeProvider>
      </ThemeModeProvider>
    </LanguageProvider>
  </React.StrictMode>
);
