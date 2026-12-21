/** @type {import("../../types").TranslationSet} */
export const pl = {
  home: {
    contentHeaderPlain: "Inżynier",
    contentHeaderAccent: "Oprogramowania",
    contentHeaderTechStack:
      "< AI-Directed Engineering | Next.js • React • TypeScript • Produkcyjny SaaS />",
    welcomeLabel: "WITAJ W MOIM PORTFOLIO",
    headerParagraph:
      "Cześć, jestem Dariusz Podczasik. Inżynier oprogramowania specjalizujący się w tworzeniu nowoczesnych aplikacji internetowych i produktów AI SaaS.",
    viewMyWork: "Zobacz projekty",
    viewCV: "Zobacz CV",
    cvUrl: `${import.meta.env.BASE_URL}cv.html`,
    cvPdfUrl: `${import.meta.env.BASE_URL}Dariusz_Podczasik_Software_Engineer_CV.pdf`,
    portraitAlt: "Portret Dariusza Podczasika",
    hearMeLabel: "Posłuchaj mnie — odtwórz krótkie wideo powitalne",
    stopPortraitLabel: "Zatrzymaj wideo powitalne",
    captionsLabel: "Napisy angielskie",
    skillsetHeader: "Mój stack technologiczny",
    learnNextHeader: "Aktualnie rozwijam",
    toolsShowcase: {
      titlePlain: "Tworzę z",
      titleAccent: "najlepszymi narzędziami",
      description:
        "Buduję szybkie, skalowalne i nowoczesne aplikacje internetowe, oparte na ekosystemie najnowocześniejszych technologii.",
      features: [
        {
          title: "Zoptymalizowana wydajność",
          subtitle: "Szybkie ładowanie",
        },
        {
          title: "Skalowalna architektura",
          subtitle: "Rośnie bez problemów",
        },
        { title: "Developer Experience", subtitle: "Czyste API" },
        { title: "Nowoczesny UI/UX", subtitle: "Dopracowane interfejsy" },
      ],
      exploreParagraph:
        "Rozwijam umiejętności i buduję przyszłość — linijka po linijce.",
      exploreAriaLabel: "Technologie, które aktualnie rozwijam",
      exploreItems: [
        {
          name: "Sztuczna inteligencja",
          description: "Buduję funkcje oparte na AI",
        },
        { name: "Stripe", description: "Infrastruktura płatności" },
        {
          name: "AI-Directed Engineering",
          description: "Development wspomagany przez AI",
        },
        {
          name: "Framer Motion",
          description: "Animacje klasy produkcyjnej",
        },
        {
          name: "Architektura SaaS",
          description: "Skalowalne wzorce SaaS",
        },
      ],
      moreTitle: "I więcej",
      moreSubtitle: "Ciągle się uczę.",
    },
  },
  about: {
    journeyLabel: "MOJA DROGA",
    journeyHeaderPlain: "Od embedded",
    journeyHeaderAccent: "do full-stack",
    journeyParagraph: `
<p>Moja droga zaczęła się od elektroniki, systemów wbudowanych, C++ i OpenGL, zanim przerodziła się w nowoczesny rozwój webowy. Dziś buduję aplikacje produkcyjne z React, Next.js, TypeScript i Supabase. Łączę solidne fundamenty inżynierii oprogramowania ze wsparciem AI, tworząc skalowalne, wartościowe rozwiązania.</p>
      `,
    journeyFeatures: [
      {
        title: "Systemy full-stack",
        description:
          "Projektuję kompletne systemy informatyczne — od uwierzytelniania i baz danych po API, wdrożenia i bezpieczeństwo. Rozumienie całości jest kluczowe.",
      },
      {
        title: "Inżynieria wspomagana przez AI",
        description:
          "Wykorzystuję AI jako partnera inżynierskiego, aby przyspieszać implementację przy zachowaniu jakości, skalowalności i łatwości utrzymania.",
      },
      {
        title: "Rozwiązywanie problemów",
        description:
          "Tworzę oprogramowanie, które rozwiązuje realne problemy i dostarcza wyjątkowych doświadczeń użytkownikom.",
      },
      {
        title: "Ciągły rozwój",
        description:
          "Stale rozwijam wiedzę w zakresie architektury oprogramowania, projektowania systemów, AI i chmury — to fundament mojego rozwoju jako inżyniera.",
      },
    ],
  },
  contact: {
    headerPlain: "Napisz",
    headerAccent: "do mnie",
    contactParagraph: "Stwórzmy razem coś wyjątkowego.",
  },
  error: {
    title: "Coś poszło nie tak",
    message: "Wystąpił nieoczekiwany błąd. Odśwież stronę.",
    reloadLabel: "Odśwież stronę",
  },
  footer: {
    tagline: "Doskonałość inżynieryjna w kodzie i designie.",
    rightsReserved: "Wszelkie prawa zastrzeżone.",
  },
  nav: {
    mainAriaLabel: "Nawigacja główna",
    skipLinkLabel: "Przejdź do treści",
    menuToggleLabel: "Przełącz menu nawigacji",
    themeToggleLabel: "Przełącz tryb ciemny",
    languageGroupLabel: "Selektor języka",
    languageSelectLabel: "Wybierz język",
    shareLabel: "Udostępnij to portfolio",
    shareTitle: "Dariusz Podczasik — Software Engineer",
    shareText:
      "Zobacz portfolio Dariusza — projektowanie wspomagane AI i nowoczesne aplikacje webowe.",
    shareCopied: "Link skopiowany",
    shareError: "Nie udało się skopiować linku",
  },
  projects: {
    // Intentional brand glyph: ȷ is U+0237 (dotless j), not a typo. Per-language
    // optical nudges live in Projects/styled.js `Header` ($lang transforms).
    header: "Proȷekty",
    regionLabel: "Karuzela projektów",
    previousLabel: "Poprzedni projekt",
    nextLabel: "Następny projekt",
    goToLabel: "Przejdź do projektu",
    githubProfileLabel: "Odwiedź mój profil GitHub",
    closeLabel: "Zamknij",
    comingSoonLabel: "Wkrótce",
    expandLabel: "Rozwiń {title}",
    liveDemoLabel: "Demo na żywo",
    repoLabel: "GitHub",
    screenshotAlt: "{title} — zrzut ekranu projektu",
  },
};
