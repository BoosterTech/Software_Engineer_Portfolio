const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ProjectModal-BhY9sjTW.js","assets/rolldown-runtime-Dd404Og2.js","assets/vendor-CANKmXjc.js"])))=>i.map(i=>d[i]);
import{a as e}from"./rolldown-runtime-Dd404Og2.js";import{A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,R as _,S as v,T as y,U as b,V as x,W as ee,_ as te,a as S,b as C,c as w,d as T,f as E,g as ne,h as re,i as ie,k as D,l as ae,m as oe,n as se,o as ce,p as le,q as ue,r as de,s as et,t as tt,u as nt,v as rt,w as it,x as at,y as ot}from"./vendor-CANKmXjc.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var O=e(u()),st=e(_()),ct=e=>{try{return localStorage.getItem(e)}catch{return null}},k=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},A=ue(),lt={English:`en`,Polish:`pl`,Spanish:`es`},ut=O.createContext({language:`English`,setLanguage:()=>{}}),dt=({children:e,initialLanguage:t=`English`})=>{let[n,r]=O.useState(()=>{let e=ct(`language`);return lt[e]?e:t}),i=O.useCallback(e=>O.startTransition(()=>r(e)),[]);return O.useEffect(()=>{document.documentElement.lang=lt[n]||`en`,k(`language`,n)},[n]),A.jsx(ut.Provider,{value:{language:n,setLanguage:i},children:e})},j=()=>O.useContext(ut),en={English:{home:{contentHeaderPlain:`Software`,contentHeaderAccent:`Engineer`,contentHeaderTechStack:`< AI-Directed Engineering | Next.js • React • TypeScript • Production SaaS />`,welcomeLabel:`WELCOME TO MY PORTFOLIO`,headerParagraph:`
Hi, I'm Dariusz Podczasik.
A Software Engineer focused on building modern web applications and AI-powered SaaS products.`,viewMyWork:`View My Work`,viewCV:`View CV`,cvUrl:`/Software_Engineer_Portfolio/cv.html`,cvPdfUrl:`/Software_Engineer_Portfolio/Dariusz_Podczasik_Software_Engineer_CV.pdf`,portraitAlt:`Portrait of Dariusz Podczasik`,hearMeLabel:`Hear me — play a short video greeting`,stopPortraitLabel:`Stop video greeting`,captionsLabel:`English captions`,skillsetHeader:`My Technology Stack`,learnNextHeader:`Currently Exploring`,toolsShowcase:{titlePlain:`Built with the`,titleAccent:`Best Tools`,description:`I craft fast, scalable, and modern web applications using a powerful ecosystem of cutting-edge technologies.`,features:[{title:`Performance Optimized`,subtitle:`Fast loads`},{title:`Scalable Architecture`,subtitle:`Grows cleanly`},{title:`Developer Experience`,subtitle:`Clean APIs`},{title:`Modern UI/UX`,subtitle:`Polished interfaces`}],exploreParagraph:`Leveling up my skills and building the future, one line at a time.`,exploreAriaLabel:`Technologies I'm currently exploring`,exploreItems:[{name:`Artificial Intelligence`,description:`Building AI-powered features`},{name:`Stripe`,description:`Payment infrastructure`},{name:`AI-Directed Engineering`,description:`AI-assisted development`},{name:`Framer Motion`,description:`Production-ready animations`},{name:`SaaS Architecture`,description:`Scalable SaaS patterns`}],moreTitle:`And More`,moreSubtitle:`Always learning.`}},about:{journeyLabel:`MY JOURNEY`,journeyHeaderPlain:`From Embedded`,journeyHeaderAccent:`to Full-Stack`,journeyParagraph:`
<p>My journey began with electronics, embedded systems, C++, and OpenGL before evolving into modern web development. Today I build production-ready applications using React, Next.js, TypeScript, and Supabase. I combine solid software engineering principles with AI-assisted workflows to create scalable, impactful solutions.</p>
      `,journeyFeatures:[{title:`Full-Stack Systems`,description:`I design complete software systems—from authentication and databases to APIs, deployment, and security. Understanding how every part works together is essential.`},{title:`AI-Assisted Engineering`,description:`I use AI as an engineering partner to accelerate implementation while maintaining code quality, scalability, and long-term maintainability.`},{title:`Problem Solving`,description:`I'm passionate about building software that solves real problems and delivers outstanding user experiences.`},{title:`Continuous Learning`,description:`I stay current with software architecture, system design, AI, and cloud technologies—essential to my growth as an engineer.`}]},contact:{headerPlain:`Let's`,headerAccent:`Connect`,contactParagraph:`Let's build something great together.`},error:{title:`Something went wrong`,message:`An unexpected error occurred. Please reload the page.`,reloadLabel:`Reload page`},footer:{tagline:`Engineering excellence through code and design.`,rightsReserved:`All rights reserved.`},nav:{mainAriaLabel:`Main navigation`,skipLinkLabel:`Skip to main content`,menuToggleLabel:`Toggle navigation menu`,themeToggleLabel:`Toggle dark mode`,languageGroupLabel:`Language selector`,languageSelectLabel:`Select language`,shareLabel:`Share this portfolio`,shareTitle:`Dariusz Podczasik — Software Engineer`,shareText:`Check out Dariusz's portfolio — AI-directed engineering and modern web applications.`,shareCopied:`Link copied`,shareError:`Couldn't copy link`},projects:{header:`Proȷects`,regionLabel:`Projects carousel`,previousLabel:`Previous project`,nextLabel:`Next project`,goToLabel:`Go to project`,githubProfileLabel:`Visit my GitHub profile`,closeLabel:`Close`,comingSoonLabel:`Coming soon`,expandLabel:`Expand {title}`,liveDemoLabel:`Live Demo`,repoLabel:`GitHub`,screenshotAlt:`{title} — project screenshot`}},Polish:{home:{contentHeaderPlain:`Inżynier`,contentHeaderAccent:`Oprogramowania`,contentHeaderTechStack:`< AI-Directed Engineering | Next.js • React • TypeScript • Produkcyjny SaaS />`,welcomeLabel:`WITAJ W MOIM PORTFOLIO`,headerParagraph:`Cześć, jestem Dariusz Podczasik. Inżynier oprogramowania specjalizujący się w tworzeniu nowoczesnych aplikacji internetowych i produktów AI SaaS.`,viewMyWork:`Zobacz projekty`,viewCV:`Zobacz CV`,cvUrl:`/Software_Engineer_Portfolio/cv.html`,cvPdfUrl:`/Software_Engineer_Portfolio/Dariusz_Podczasik_Software_Engineer_CV.pdf`,portraitAlt:`Portret Dariusza Podczasika`,hearMeLabel:`Posłuchaj mnie — odtwórz krótkie wideo powitalne`,stopPortraitLabel:`Zatrzymaj wideo powitalne`,captionsLabel:`Napisy angielskie`,skillsetHeader:`Mój stack technologiczny`,learnNextHeader:`Aktualnie rozwijam`,toolsShowcase:{titlePlain:`Tworzę z`,titleAccent:`najlepszymi narzędziami`,description:`Buduję szybkie, skalowalne i nowoczesne aplikacje internetowe, oparte na ekosystemie najnowocześniejszych technologii.`,features:[{title:`Zoptymalizowana wydajność`,subtitle:`Szybkie ładowanie`},{title:`Skalowalna architektura`,subtitle:`Rośnie bez problemów`},{title:`Developer Experience`,subtitle:`Czyste API`},{title:`Nowoczesny UI/UX`,subtitle:`Dopracowane interfejsy`}],exploreParagraph:`Rozwijam umiejętności i buduję przyszłość — linijka po linijce.`,exploreAriaLabel:`Technologie, które aktualnie rozwijam`,exploreItems:[{name:`Sztuczna inteligencja`,description:`Buduję funkcje oparte na AI`},{name:`Stripe`,description:`Infrastruktura płatności`},{name:`AI-Directed Engineering`,description:`Development wspomagany przez AI`},{name:`Framer Motion`,description:`Animacje klasy produkcyjnej`},{name:`Architektura SaaS`,description:`Skalowalne wzorce SaaS`}],moreTitle:`I więcej`,moreSubtitle:`Ciągle się uczę.`}},about:{journeyLabel:`MOJA DROGA`,journeyHeaderPlain:`Od embedded`,journeyHeaderAccent:`do full-stack`,journeyParagraph:`
<p>Moja droga zaczęła się od elektroniki, systemów wbudowanych, C++ i OpenGL, zanim przerodziła się w nowoczesny rozwój webowy. Dziś buduję aplikacje produkcyjne z React, Next.js, TypeScript i Supabase. Łączę solidne fundamenty inżynierii oprogramowania ze wsparciem AI, tworząc skalowalne, wartościowe rozwiązania.</p>
      `,journeyFeatures:[{title:`Systemy full-stack`,description:`Projektuję kompletne systemy informatyczne — od uwierzytelniania i baz danych po API, wdrożenia i bezpieczeństwo. Rozumienie całości jest kluczowe.`},{title:`Inżynieria wspomagana przez AI`,description:`Wykorzystuję AI jako partnera inżynierskiego, aby przyspieszać implementację przy zachowaniu jakości, skalowalności i łatwości utrzymania.`},{title:`Rozwiązywanie problemów`,description:`Tworzę oprogramowanie, które rozwiązuje realne problemy i dostarcza wyjątkowych doświadczeń użytkownikom.`},{title:`Ciągły rozwój`,description:`Stale rozwijam wiedzę w zakresie architektury oprogramowania, projektowania systemów, AI i chmury — to fundament mojego rozwoju jako inżyniera.`}]},contact:{headerPlain:`Napisz`,headerAccent:`do mnie`,contactParagraph:`Stwórzmy razem coś wyjątkowego.`},error:{title:`Coś poszło nie tak`,message:`Wystąpił nieoczekiwany błąd. Odśwież stronę.`,reloadLabel:`Odśwież stronę`},footer:{tagline:`Doskonałość inżynieryjna w kodzie i designie.`,rightsReserved:`Wszelkie prawa zastrzeżone.`},nav:{mainAriaLabel:`Nawigacja główna`,skipLinkLabel:`Przejdź do treści`,menuToggleLabel:`Przełącz menu nawigacji`,themeToggleLabel:`Przełącz tryb ciemny`,languageGroupLabel:`Selektor języka`,languageSelectLabel:`Wybierz język`,shareLabel:`Udostępnij to portfolio`,shareTitle:`Dariusz Podczasik — Software Engineer`,shareText:`Zobacz portfolio Dariusza — projektowanie wspomagane AI i nowoczesne aplikacje webowe.`,shareCopied:`Link skopiowany`,shareError:`Nie udało się skopiować linku`},projects:{header:`Proȷekty`,regionLabel:`Karuzela projektów`,previousLabel:`Poprzedni projekt`,nextLabel:`Następny projekt`,goToLabel:`Przejdź do projektu`,githubProfileLabel:`Odwiedź mój profil GitHub`,closeLabel:`Zamknij`,comingSoonLabel:`Wkrótce`,expandLabel:`Rozwiń {title}`,liveDemoLabel:`Demo na żywo`,repoLabel:`GitHub`,screenshotAlt:`{title} — zrzut ekranu projektu`}},Spanish:{home:{contentHeaderPlain:`Ingeniero de`,contentHeaderAccent:`Software`,contentHeaderTechStack:`< AI-Directed Engineering | Next.js • React • TypeScript • SaaS de producción />`,welcomeLabel:`BIENVENIDO A MI PORTAFOLIO`,headerParagraph:`Hola, soy Dariusz Podczasik. Ingeniero de software especializado en aplicaciones web modernas y productos SaaS impulsados por IA.`,viewMyWork:`Ver proyectos`,viewCV:`Ver CV`,cvUrl:`/Software_Engineer_Portfolio/cv.html`,cvPdfUrl:`/Software_Engineer_Portfolio/Dariusz_Podczasik_Software_Engineer_CV.pdf`,portraitAlt:`Retrato de Dariusz Podczasik`,hearMeLabel:`Escúchame — reproducir un breve saludo en video`,stopPortraitLabel:`Detener el saludo en video`,captionsLabel:`Subtítulos en inglés`,skillsetHeader:`Mi stack tecnológico`,learnNextHeader:`Actualmente aprendiendo`,toolsShowcase:{titlePlain:`Construyo con`,titleAccent:`las mejores herramientas`,description:`Creo aplicaciones web rápidas, escalables y modernas usando un potente ecosistema de tecnologías de vanguardia.`,features:[{title:`Rendimiento optimizado`,subtitle:`Cargas rápidas`},{title:`Arquitectura escalable`,subtitle:`Crece sin problemas`},{title:`Experiencia de desarrollador`,subtitle:`APIs limpias`},{title:`UI/UX moderno`,subtitle:`Interfaces pulidas`}],exploreParagraph:`Subiendo de nivel y construyendo el futuro, una línea a la vez.`,exploreAriaLabel:`Tecnologías que estoy explorando`,exploreItems:[{name:`Inteligencia artificial`,description:`Funciones impulsadas por IA`},{name:`Stripe`,description:`Infraestructura de pagos`},{name:`AI-Directed Engineering`,description:`Desarrollo asistido por IA`},{name:`Framer Motion`,description:`Animaciones listas para producción`},{name:`Arquitectura SaaS`,description:`Patrones SaaS escalables`}],moreTitle:`Y más`,moreSubtitle:`Siempre aprendiendo.`}},about:{journeyLabel:`MI VIAJE`,journeyHeaderPlain:`De embedded`,journeyHeaderAccent:`a full-stack`,journeyParagraph:`
<p>Mi viaje comenzó con electrónica, sistemas embebidos, C++ y OpenGL, antes de evolucionar hacia el desarrollo web moderno. Hoy construyo aplicaciones listas para producción con React, Next.js, TypeScript y Supabase. Combino principios sólidos de ingeniería de software con flujos asistidos por IA para crear soluciones escalables e impactantes.</p>
      `,journeyFeatures:[{title:`Sistemas full-stack`,description:`Diseño sistemas completos: desde autenticación y bases de datos hasta APIs, despliegue y seguridad. Entender cómo encaja cada parte es esencial.`},{title:`Ingeniería asistida por IA`,description:`Uso la IA como aliada de ingeniería para acelerar la implementación manteniendo calidad de código, escalabilidad y mantenibilidad a largo plazo.`},{title:`Resolución de problemas`,description:`Me apasiona crear software que resuelva problemas reales y ofrezca experiencias de usuario sobresalientes.`},{title:`Aprendizaje continuo`,description:`Me mantengo al día en arquitectura de software, diseño de sistemas, IA y tecnologías en la nube — esencial para mi crecimiento como ingeniero.`}]},contact:{headerPlain:`Ponte en`,headerAccent:`contacto`,contactParagraph:`Construyamos algo increíble juntos.`},error:{title:`Algo salió mal`,message:`Se produjo un error inesperado. Recarga la página.`,reloadLabel:`Recargar página`},footer:{tagline:`Excelencia en ingeniería a través del código y el diseño.`,rightsReserved:`Todos los derechos reservados.`},nav:{mainAriaLabel:`Navegación principal`,skipLinkLabel:`Saltar al contenido`,menuToggleLabel:`Alternar menú de navegación`,themeToggleLabel:`Cambiar modo oscuro`,languageGroupLabel:`Selector de idioma`,languageSelectLabel:`Seleccionar idioma`,shareLabel:`Compartir este portafolio`,shareTitle:`Dariusz Podczasik — Software Engineer`,shareText:`Mira el portafolio de Dariusz — ingeniería dirigida por IA y aplicaciones web modernas.`,shareCopied:`Enlace copiado`,shareError:`No se pudo copiar el enlace`},projects:{header:`Proyectos`,regionLabel:`Carrusel de proyectos`,previousLabel:`Proyecto anterior`,nextLabel:`Proyecto siguiente`,goToLabel:`Ir al proyecto`,githubProfileLabel:`Visita mi perfil de GitHub`,closeLabel:`Cerrar`,comingSoonLabel:`Próximamente`,expandLabel:`Expandir {title}`,liveDemoLabel:`Demo en vivo`,repoLabel:`GitHub`,screenshotAlt:`{title} — captura de pantalla del proyecto`}}},M=()=>{let{language:e}=j();return en[e]||en.English},tn=o.main`
  position: relative;
  z-index: var(--z-content);
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    max-width: 100%;
    width: 100%;
    padding: 0 var(--spacing-md);
  }
`,N={light:`#ffffff`,dark:`#0a0f1c`},nn=f`
  :root {
    /* Light theme colors */
    --color-primary: #2563eb;
    --color-primary-hover: #1d4ed8;
    --color-secondary: #64748b;
    --color-accent: #06b6d4;
    --color-background: ${N.light};
    --color-surface: #f8fafc;
    --color-surface-rgb: 248, 250, 252;
    --color-text-primary: #0f172a;
    --color-text-primary-rgb: 15, 23, 42;
    --color-text-secondary: #475569;
    --color-border: #e2e8f0;
    --color-shadow: rgba(0, 0, 0, 0.1);
    --color-on-primary: #ffffff;

    /* Dark theme colors */
    --color-dark-primary: #2b8de4;
    --color-dark-primary-hover: #1e6fd6;
    --color-dark-secondary: #94a3b8;
    --color-dark-accent: #22d3ee;
    --color-dark-background: ${N.dark};
    --color-dark-surface: rgba(17, 24, 39, 0.8);
    --color-dark-text-primary: #ffffff;
    --color-dark-text-secondary: #94a3b8;
    --color-dark-border: #1e293b;
    --color-dark-shadow: rgba(0, 0, 0, 0.4);

    /* Portfolio accent / glass tokens */
    --color-cyan: #00a3ff;
    --color-cyan-rgb: 0, 163, 255;
    --color-cyan-light: #28c9ff;
    --color-cyan-dark: #0a84c7;
    --color-deep-navy: #020617;
    --color-navy: #041126;
    --color-panel-rgb: 226, 232, 240;
    --color-off-white: #0f172a;
    --color-slate: #475569;
    --color-contact-tile-bg: rgba(255, 255, 255, 0.6);
    --color-contact-tile-border: rgba(15, 23, 42, 0.08);
    --color-contact-shadow: rgba(0, 0, 0, 0.08);
    --color-white: #ffffff;
    --color-white-rgb: 255, 255, 255;
    --color-black: #000000;
    --color-black-rgb: 0, 0, 0;

    /* Component tokens */
    --color-tooltip: rgba(40, 142, 221, 0.95);
    --color-tooltip-rgb: 40, 142, 221;
    --color-terminal-bg: #f6f8fa;
    --color-terminal-header-bg: rgba(0, 0, 0, 0.04);
    --color-terminal-border: rgba(0, 0, 0, 0.1);
    --color-terminal-shadow: rgba(0, 0, 0, 0.15);
    --color-code-red: #ff5f56;
    --color-code-yellow: #ffbd2e;
    --color-code-green: #27c93f;
    --color-code-text: #24292f;
    --color-code-comment: #59636e;
    --color-code-keyword: #cf222e;
    --color-code-type: #953800;
    --color-code-string: #0a3069;
    --color-code-property: #0550ae;
    --color-code-boolean: #0550ae;
    --color-code-variable: #b54708;
    --color-sun-orange: #ffb347;
    --color-sun-yellow: #ffcc33;
    --color-sun-yellow-rgb: 255, 204, 51;
    --color-sun-text: #222222;
    --color-sun-backdrop-rgb: 20, 20, 20;
    --color-sun-button-bg-rgb: 30, 30, 30;
    --color-primary-rgb: 37, 99, 235;
    --color-dark-background-rgb: 10, 15, 28;
    --color-hero-nav-bg: rgba(15, 23, 42, 0.7);

    /* Footer theme tokens (light mode defaults) */
    --color-footer-bg-start: rgba(241, 245, 249, 0.75);
    --color-footer-bg-end: rgba(226, 232, 240, 0.75);
    --color-footer-border: rgba(15, 23, 42, 0.08);
    --color-footer-texture-opacity: 0.25;

    /* Layout tokens */
    --container-max-width: 1200px;

    /* Spacing */
    --spacing-xxs: 0.125rem;
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --spacing-2xl: 3rem;
    --spacing-3xl: 4rem;

    /* Border radius */
    --radius-sm: 0.375rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --radius-xl: 1rem;

    /* Shadows */
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow-md:
      0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    --shadow-lg:
      0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    --shadow-xl:
      0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);

    /* Transitions */
    --transition-fast: 150ms ease-in-out;
    --transition-normal: 250ms ease-in-out;
    --transition-slow: 350ms ease-in-out;

    /* Layout helpers */
    --nav-height: 64px;
    --nav-height-mobile: 80px;
    --breakpoint-xl2: 1100px;

    /* Stacking scale — the only sanctioned z-index values */
    --z-underlay: -1;
    --z-base: 0;
    --z-content: 1;
    --z-raised: 2;
    --z-media: 3;
    --z-float: 4;
    --z-sticky: 10;
    --z-nav: 1000;
    --z-nav-menu: 1001;
    --z-modal: 1100;
  }

  [data-theme="dark"] {
    --color-primary: var(--color-dark-primary);
    --color-primary-hover: var(--color-dark-primary-hover);
    --color-secondary: var(--color-dark-secondary);
    --color-accent: var(--color-dark-accent);
    --color-background: var(--color-dark-background);
    --color-surface: var(--color-dark-surface);
    --color-surface-rgb: 17, 24, 39;
    --color-text-primary: var(--color-dark-text-primary);
    --color-text-primary-rgb: 255, 255, 255;
    --color-text-secondary: var(--color-dark-text-secondary);
    --color-border: var(--color-dark-border);
    --color-shadow: var(--color-dark-shadow);
    --color-on-primary: var(--color-deep-navy);
    --color-panel-rgb: 8, 18, 37;
    --color-off-white: #f8fafc;
    --color-slate: #94a3b8;
    --color-contact-tile-bg: rgba(255, 255, 255, 0.04);
    --color-contact-tile-border: rgba(255, 255, 255, 0.08);
    --color-contact-shadow: rgba(0, 0, 0, 0.45);
    --color-footer-bg-start: rgba(2, 6, 23, 0.75);
    --color-footer-bg-end: rgba(4, 17, 38, 0.75);
    --color-footer-border: rgba(var(--color-white-rgb), 0.06);
    --color-footer-texture-opacity: 0.4;

    /* Code terminal dark palette */
    --color-terminal-bg: #0b1220;
    --color-terminal-header-bg: rgba(255, 255, 255, 0.03);
    --color-terminal-border: rgba(255, 255, 255, 0.1);
    --color-terminal-shadow: rgba(0, 0, 0, 0.5);
    --color-code-text: #abb2bf;
    --color-code-comment: #7f848e;
    --color-code-keyword: #c678dd;
    --color-code-type: #e5c07b;
    --color-code-string: #98c379;
    --color-code-property: #e06c75;
    --color-code-boolean: #56b6c2;
    --color-code-variable: #61afef;
  }
`,rn=O.createContext({isDark:!1,toggleTheme:()=>{}}),an=({children:e,initialIsDark:t})=>{let[n,r]=O.useState(()=>{if(typeof t==`boolean`)return t;let e=ct(`theme`);return e?e===`dark`:window.matchMedia(`(prefers-color-scheme: dark)`).matches});O.useEffect(()=>{n?(document.documentElement.setAttribute(`data-theme`,`dark`),k(`theme`,`dark`)):(document.documentElement.removeAttribute(`data-theme`),k(`theme`,`light`));let e=N[n?`dark`:`light`];document.querySelectorAll(`meta[name="theme-color"]`).forEach(t=>t.setAttribute(`content`,e))},[n]);let i=O.useCallback(()=>O.startTransition(()=>r(e=>!e)),[]);return A.jsx(rn.Provider,{value:{isDark:n,toggleTheme:i},children:e})},on=()=>O.useContext(rn),sn=o.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  cursor: pointer;
  color: var(--color-text-primary);
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }
`,cn=o.div`
  width: 22px;
  height: 22px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`,ln=o.div`
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: currentColor;
  transition:
    transform 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s ease;

  &::before {
    content: "";
    position: absolute;
    top: -6px;
    left: -6px;
    right: -6px;
    bottom: -6px;
    border-radius: 50%;
    border: 2px solid currentColor;
    border-top-color: transparent;
    border-bottom-color: transparent;
    border-left-color: transparent;
    transition:
      transform 0.4s cubic-bezier(0.4, 0, 0.2, 1),
      opacity 0.3s ease;
    transform: rotate(0deg);
  }

  ${({$isDark:e})=>e&&`transform: scale(0); opacity: 0; &::before { transform: scale(0); opacity: 0; }`}
`,un=o.div`
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  box-shadow: inset 5px -2px 0 0 currentColor;
  transform: scale(0);
  opacity: 0;
  transition:
    transform 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s ease;

  ${({$isDark:e})=>e&&`transform: scale(1); opacity: 1;`}
`,dn=({$isDark:e})=>A.jsxs(cn,{children:[A.jsx(ln,{$isDark:e}),A.jsx(un,{$isDark:e})]}),er=()=>{let{isDark:e,toggleTheme:t}=on(),{nav:n}=M();return A.jsx(sn,{onClick:t,onMouseDown:e=>e.stopPropagation(),"data-testid":`dark-mode-toggle`,role:`switch`,"aria-checked":e,"aria-label":n.themeToggleLabel,tabIndex:0,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())},children:A.jsx(dn,{$isDark:e})})},tr=o.div`
  display: flex;
  position: relative;
`,nr=o.button`
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  background: none;
  border: none;
  border-radius: var(--radius-md);
  padding: var(--spacing-xs) var(--spacing-sm);
  cursor: pointer;
  color: var(--color-text-primary);
  font-size: 0.85rem;
  font-weight: 600;
  transition: all var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }

  svg {
    font-size: 1.1rem;
    flex-shrink: 0;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    padding: var(--spacing-xs);
    font-size: 0;

    svg {
      font-size: 1.25rem;
    }
  }
`,rr=o.div`
  position: absolute;
  top: calc(100% + var(--spacing-xs));
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-xs);
  min-width: 140px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-4px);
  transition:
    opacity var(--transition-fast),
    transform var(--transition-fast),
    visibility var(--transition-fast);
  z-index: var(--z-nav-menu);

  &.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
`,ir=o.button`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  padding: var(--spacing-xs) var(--spacing-sm);
  cursor: pointer;
  color: var(--color-text-primary);
  font-size: 0.85rem;
  font-weight: 500;
  text-align: left;
  transition: all var(--transition-fast);

  &:hover {
    background: rgba(var(--color-primary-rgb, 99, 102, 241), 0.1);
    color: var(--color-primary);
  }

  ${e=>e.$isActive&&f`
      background: rgba(var(--color-primary-rgb, 99, 102, 241), 0.1);
      color: var(--color-primary);
      font-weight: 600;
    `}

  img {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 1px solid var(--color-border);
    flex-shrink: 0;
  }
`,P=[{name:`English`,flag:`data:image/webp;base64,UklGRvIEAABXRUJQVlA4IOYEAADwFQCdASowADAAPlEei0UjoaEcbt4AOAUEtgBOmXs7D9a8yKjf0f8G5J3z5Tj/xX6J/mwepPzE/sp+sHvoeiPzmeoU9ADpS/77/xLU2aO52/g98JEL7W8JO8H3VZJf73vBIAPy/+k/7/jK0lmM30Ic+D057A/6xf8Lr+ftz7KX7eE4ClfGRVjhmAhiMnD8t0ooLNFXyiEaZxVTcDlqlj332v53h4ko3xyuzo7xcXgg43e8Hd6tMFtwAP7+q3M1P0FmZboY4nQ+f0exKGyqc0OtERMrdhegMGE5xNRNaV+paU3cZ3/xLA/4MlOQKSkBHkxX02fi71zJ4EznB3RVmk6VSqmahlDP/rOWl6r9PzWIak+e9COyQf4lHNKNb88vs9kfZVFBU179SXHZs2WNGK4/R4nlzM6ofQPjJsAC+HFgUz+zEEzjovACtxcod/n+9Aae8HG+wlPeagYj+qqkI1Wu1wGdiSs3NwfRasFrFdzrWDUiVxMxHERp7NMjMZrgcPRn7xs2Uy/92CS4hce0UIFnPsnxmnOJdNaLNWgYRQYrn4cdiba7HlbZ6jjy9OwN+y2v4TeSaU2/GzUh6gUiog07s97fZ+GnyoH2EeO6f/RiROjFBeeT/jcLkJwBJk6H7ijvdwUAwR5jxBVX0xN8JiDOalAFUM31Tj++7R10NO+4Bdh43a3zZX8WnHhihQ+gNDETsB4vcOOflpJt+zFNGvx0DInPshfBs8lZqPU/qMatxA6n14FHchREwxcXfx/LbzvLjbe4Rxa6/qWQO9keq3nHEuyb5X7nmF/dK/85/cVnvvmYBsr41aUbfHbmltGwLHDh+D2F/kx3oXlH8y4rmAtn/P0C0ITluT/9SEkPvF5/4wjbMWxLpNPqId63Isxxd3HVH9Q6OXP507mMjBYZc9dwdsIyBoatRe5WZco4f8mOdjFaL/NIRL6qE157csLu2ZfoqLLO+A3DDt5qqUflg9Pw3dVNb2U1D/3g75MJu7dlBQ6cPO7HecK6eoA+Tl6Sm92JCFYPGO9bCpRKIwWT4KY7WSmPEJKHWWQvfe+B5XB9qzrP2c/Hu4+gb40bC0tfSWJSAF7o1Gn4BHS7H36Z6w2N3hmfkeREGM4NBKgMt8rwyPH02n9/5d+4rmf8WmMwMWRSwgT/Yv1Iuo685pfqr9AC0WDe36nIe20D4sknyBebWRpfn8VcXlBLQEM4e0bjonkBVu26hvt98lEWQBbtvmVBkeOoVQJD728dtJFAbTm9P9eBoU15HGLWignBP+V3CuhVxQumAkqYFk3LLnWzsZQH9v6SGACS/PywE2GjGpv2uRu0SRVSC0+i1QqRgqscFmSbUa+OE9lLZ1iYlYPhLlhs2iPnsR4JESPP/THXL/kU/f9nDZZLh7bb+qbGTzvDfJmwOeDAyiBxZAUgC0ZUF2n7rRF2BLBXx+0EU1lt1vzz88b+vfHO59Nm/tRDARISF5LgSijw7WOQ/Q/2f/WpJF6uRNvtV4eQOfWAsOE2HssYsCEPYS3ZFvKX8KZO+XOuw/n+hbIpcH0jgYXJf0DXIPBagynMgj7lrdnJXGXklCc7Q62Dv/XMLYwZQ+lYMwlDArzjfdVP5qiLrnl2ubVmLPZCQDJNqaeAiJDtVTLAlvDi5rX50HPG35WSc/3yLKuVJ+dEnowAAAA=`,code:`EN`},{name:`Polish`,flag:`data:image/webp;base64,UklGRigDAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSPwBAAABkFzbtmlb8+x1njJ437Z/JjaLthmBHYptl/1//dnYa8/5ebEjiIgJQMXBgGLa+gu3P3eNjHR9vnNxw/QCsIAaF1agdffTQVH/pYae7xuLwoqaWMDES12iPDopkR5dVPflSQhWA0PjkW7RnaqY7lTP8SZYVSXmvFKKSTVkTHozH2UVJZb1KFI1ZlTfapQVldguuuro1B6UFRh2yJPqmly7Uf7HsEKJqjOT1sD+ETC/S0l1T+pZhACgQOMzuTJ0vWxCARiOKirLqJMwBExpF/OgOqchGC4oKtOoKzCMaxNzoTonAnvlytZ1EHislE/Sc0wfEPOhhmatkytj18ZzijlFXbolz8l1/5NSTtS3TjGvvkGPeY+OpMxjj6iMqb6vSnl9vyvPyfXgomJOUVc2yHNybZ41JOZDDc/GM6V8kl4CB+T5uA4DEzvEXKiuyTBcUcwl6josYHqXmAfVPRMBhlOKeUSdhQEFml7Jc3C9a0EBIGBxr1L9kvqWIuBvw3o568WkTTD8u8Q+eapPch1Eif8b9olej0QdgKHSEmv75awVXQMbUKLyEos+KEXWgjHp42KUqNbQfKZPdGdldKf6zrbAUL0FTLneI9KjkxLp0Un13pyGYKhlYQUmHH49LOq/1PCbIxNQWIEaBwPCrK3XHv0ckAZ+Prq+bXYALKBiVlA4IAYBAABQBgCdASowADAAPlkijkUjoiEarqwAOAWEszVsT3Kq5A+6rwAHSQfsp+zPuAf1kIzlEHgQImfNCJBVAAD+/QhYYcDw1CQ/XJ3kofvl6LWx//YJoxqbeyOKZLuMzIM1/2XEw9pm7JgspHK8ZCyImBGft87//uP5RN//4E7/qasb0r9uSJtqWqeMtbumrBeiWTQa9JpFmi5Ft9Fn9dnibSTp/GbcK/jsrWLyH/+vf/zbZ2yeJ8XnLfhWPp190LFuyeN4676xbJlSU9r/ViyWELwuuZHddO2ZjE6v1AWCXn5optT8jmfMwRNQdLp8Mto9JgM3k9aDQd2o5P/UfpzEfDogz+Pb4AAA`,code:`PL`},{name:`Spanish`,flag:`data:image/webp;base64,UklGRkgDAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSK4BAAABkFxtm1snn2Z0jlxDztkGqnG2O8heXujBsRu4OzJU4NBBHJmomf9bKI3+CiKCgdu2cez0vtstyRvQSGOBZGb3sn+Xh5Df9S93ZhPAGkQysQmGjr/8pbBG4b8vJ8PlhqJgDcavniniCy/Chg24q3EYG4EUWc9RvBc2sbqP/F2GNCIs/2AohBGUIvDnSqukWHthNReX4ct6i6TYp3h2oBfuN0qKA/rATgy+USw26IUdKZ4bqK5j8Maxku+YpXsDAyDBwFd6KtDza4YEsHjLgios2IOFwcwjRQfCx2kYi8sy1UouYDF6X6ZaycMocFgfozPkAPjIoIfAj5j7U5b1in/mtsqyZnHrlIUmCp5+0I7e3zBoIvA6p2hC6Cp51aw+nHpBv4v+RPrfif53qP+d6/9HOFD/T0cfNPXA/SgsLpT1jMG0sh6DRU9XTyJB9kVniOeXDElVzz/r6Pnnqp4HLNZ17Mg6bJNZU7NTDbLX3Q7utRrO1byjnV1Dqm7HNf0E18tg4/yQsYsoP+T5agzGRvs5g0efW/ycv5+Ph9r8nBg/aueif+tCcLf9i52Zdj8KVlA4IHQBAABwCgCdASowADAAPlkij0UjoiGY7M78OAWEtjUbqPHccOvlv43fjByIncb8QOgypbCRc//0gH6gcAB0kf7T/tV7PAEcXohyNtQfNrDfmiqiLTQquKOXwNryzx4NgAD+9ol+JC7oe0KUuj6zJdn8wbaTIcu5HrCmQvtxOX+Z4N8HgVQiQWQ+4kmaI9rXFgzP6UwG0Z2xpano5ccw1FrD13gzb5cx7s1XLVs2uAFP0rLXl81BdvaQ2yktNAQvB2ZwvW4WwcyUm4HMSTZj3LlwYGeEBTqHA3dEsGNHeL9NtFqey7LP98dNuXnV9cHhWaTx/GcJW0mJ3riGAADfUMN9tqlBNOPkn/JhXEN+MdJYeTL5TunEDHabd0fasUEz83eKt7qzWg58cyaFfHse/UvBHVqKjbWKUSmrmoYDEBc10nxE+I0iw0CCED4cI+0rSOyYeP+JsETpi1ZENHuGazMTY56/Wwf+h6qWSuAht6i1JNu4S9HiAAA=`,code:`ES`}],ar=({onOpen:e})=>{let{language:t,setLanguage:n}=j(),{nav:r}=M(),[i,a]=O.useState(!1),o=O.useRef(null),s=O.useRef(null),c=O.useRef([]);O.useEffect(()=>{let e=e=>{o.current&&!o.current.contains(e.target)&&a(!1)},t=()=>{a(!1)};return document.addEventListener(`mousedown`,e),window.addEventListener(`scroll`,t,{passive:!0}),()=>{document.removeEventListener(`mousedown`,e),window.removeEventListener(`scroll`,t)}},[]);let l=()=>{let t=!i;a(t),t&&e&&e()},u=e=>{n(e),a(!1)},d=e=>{e.key===`Escape`&&i&&(e.preventDefault(),a(!1),s.current?.focus())},f=(e,t)=>{e.key===`ArrowDown`?(e.preventDefault(),c.current[(t+1)%P.length]?.focus()):e.key===`ArrowUp`&&(e.preventDefault(),c.current[(t-1+P.length)%P.length]?.focus())};return A.jsxs(tr,{ref:o,role:`group`,"aria-label":r.languageGroupLabel,onKeyDown:d,children:[A.jsx(nr,{ref:s,onClick:l,onKeyDown:t=>{t.key===`ArrowDown`&&!i&&(t.preventDefault(),a(!0),e&&e(),requestAnimationFrame(()=>c.current[0]?.focus()))},"aria-label":r.languageSelectLabel,"aria-expanded":i,"aria-haspopup":`listbox`,children:A.jsx(ot,{})}),A.jsx(rr,{className:i?`open`:``,role:`listbox`,children:P.map((e,n)=>A.jsxs(ir,{ref:e=>{c.current[n]=e},$isActive:t===e.name,onClick:()=>u(e.name),onKeyDown:e=>f(e,n),role:`option`,"aria-selected":t===e.name,children:[A.jsx(`img`,{src:e.flag,alt:``}),e.name]},e.name))})]})},or=o.div`
  position: relative;
  display: flex;
`,sr=o.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  cursor: pointer;
  color: var(--color-text-primary);
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }

  svg {
    font-size: 1.2rem;
  }
`,cr=o.span`
  position: absolute;
  top: calc(100% + var(--spacing-xs));
  right: 0;
  white-space: nowrap;
  font-size: 0.8rem;
  font-weight: 600;
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  color: var(--color-text-primary);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-4px);
  transition:
    opacity var(--transition-fast),
    transform var(--transition-fast),
    visibility var(--transition-fast);
  pointer-events: none;

  &.visible {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,lr=o.button`
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  margin-top: var(--spacing-xs);
  padding-top: var(--spacing-md);
  border: none;
  border-top: 1px solid var(--color-border);
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  background: none;
  cursor: pointer;
  color: var(--color-text-primary);
  font: inherit;
  font-weight: 600;
  font-size: 1rem;
  min-height: 48px;
  text-align: left;
  white-space: nowrap;
  transition: color var(--transition-fast);

  svg {
    font-size: 1.2rem;
    color: var(--color-primary);
    flex-shrink: 0;
    width: 20px;
    transition: color var(--transition-fast);
  }

  &:hover {
    color: var(--color-primary);
  }

  ${e=>e.$feedback&&`
      color: var(--color-primary);
      svg {
        color: var(--color-accent);
      }
    `}
`,F=`${window.location.origin}/Software_Engineer_Portfolio/`,ur=2e3,dr=()=>{let{nav:e}=M(),[t,n]=O.useState(null),r=O.useRef(null);O.useEffect(()=>()=>clearTimeout(r.current),[]);let i=e=>{n(e),clearTimeout(r.current),r.current=setTimeout(()=>n(null),ur)},a=()=>{let e=document.createElement(`textarea`);e.value=F,e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select();let t=document.execCommand(`copy`);return e.remove(),t},o=async()=>{try{navigator.clipboard?.writeText?(await navigator.clipboard.writeText(F),i(`copied`)):i(a()?`copied`:`error`)}catch{i(`error`)}};return{feedback:t,share:async()=>{if(navigator.share)try{let t={title:e.shareTitle,text:e.shareText,url:F};if(navigator.userAgentData?.mobile??window.matchMedia(`(pointer: coarse)`).matches)try{let e=await fetch(`/Software_Engineer_Portfolio/social_preview.jpg`),n=new File([await e.blob()],`preview.jpg`,{type:`image/jpeg`});navigator.canShare?.({files:[n]})&&(t.files=[n])}catch{}await navigator.share(t)}catch(e){e?.name!==`AbortError`&&i(`error`)}else o()},nav:e}},ei=()=>{let{feedback:e,share:t,nav:n}=dr();return A.jsxs(or,{children:[A.jsx(sr,{onClick:t,"aria-label":n.shareLabel,"data-testid":`share-button`,children:e===`copied`?A.jsx(E,{"aria-hidden":!0}):A.jsx(et,{"aria-hidden":!0})}),A.jsx(cr,{className:e?`visible`:``,"aria-live":`polite`,"data-testid":`share-tooltip`,children:e===`copied`?n.shareCopied:e===`error`?n.shareError:``})]})},ti=()=>{let{feedback:e,share:t,nav:n}=dr(),r=e===`copied`?n.shareCopied:e===`error`?n.shareError:n.shareLabel;return A.jsxs(lr,{onClick:t,$feedback:e,"data-testid":`mobile-share-item`,"aria-live":`polite`,children:[e===`copied`?A.jsx(E,{"aria-hidden":!0}):A.jsx(et,{"aria-hidden":!0}),r]})},I=e=>O.useSyncExternalStore(t=>{let n=window.matchMedia(e);return n.addEventListener(`change`,t),()=>n.removeEventListener(`change`,t)},()=>window.matchMedia(e).matches,()=>!1),ni=e=>{let[t,n]=O.useState(e[0]);return O.useEffect(()=>{if(typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&n(e.target.id)})},{rootMargin:`-40% 0px -55% 0px`,threshold:0});e.forEach(e=>{let n=document.getElementById(e);n&&t.observe(n)});let r=()=>{document.body.style.position!==`fixed`&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2&&n(e[e.length-1])};return window.addEventListener(`scroll`,r,{passive:!0}),r(),()=>{t.disconnect(),window.removeEventListener(`scroll`,r)}},[e]),t},L=ce(),R={breakpoint:{xxs:`280px`,xs:`320px`,sm:`375px`,md:`600px`,lg:`768px`,xl:`1024px`,xl2:`1100px`}},ri=o.div`
  width: 20px;
  height: 16px;
  position: relative;
`,z=o.span`
  position: absolute;
  left: 0;
  top: 50%;
  width: 100%;
  height: 2px;
  background: currentColor;
  border-radius: 2px;
  transform-origin: center;
  transition:
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.3s ease;

  &:nth-child(1) {
    transform: translateY(-7px);
    ${({$open:e})=>e&&`transform: translateY(0) rotate(45deg);`}
  }

  &:nth-child(2) {
    transform: translateY(0);
    ${({$open:e})=>e&&`transform: translateY(0) scaleX(0); opacity: 0;`}
  }

  &:nth-child(3) {
    transform: translateY(7px);
    ${({$open:e})=>e&&`transform: translateY(0) rotate(-45deg);`}
  }
`,ii=({$open:e})=>A.jsxs(ri,{children:[A.jsx(z,{$open:e}),A.jsx(z,{$open:e}),A.jsx(z,{$open:e})]}),B=-120,V=-180,H={English:[{name:`Home`,slug:`home`,offset:B},{name:`About me`,slug:`about`,offset:-25},{name:`Projects`,slug:`projects`,offset:-40,offsetMobile:V},{name:`Contact`,slug:`contact`,offset:-90}],Polish:[{name:`Strona główna`,slug:`home`,offset:B},{name:`O mnie`,slug:`about`,offset:-25},{name:`Projekty`,slug:`projects`,offset:-40,offsetMobile:V},{name:`Kontakt`,slug:`contact`,offset:-90}],Spanish:[{name:`Inicio`,slug:`home`,offset:B},{name:`Acerca de`,slug:`about`,offset:-25},{name:`Proyectos`,slug:`projects`,offset:-40,offsetMobile:V},{name:`Contacto`,slug:`contact`,offset:-90}]},U=f`
  @media (forced-colors: active) {
    forced-color-adjust: none;
    background: none;
    color: CanvasText;
    -webkit-text-fill-color: CanvasText;
  }
`,ai=g`
  0%, 100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
`,W=f`
  background-position: 0% 50%;

  &::before {
    content: attr(data-text) / "";
    position: absolute;
    inset: 0;
    padding: inherit;
    background: inherit;
    background-position: 100% 50%;
    background-clip: text;
    -webkit-background-clip: text;
    opacity: 0;
    animation: ${ai} 15s ease-in-out infinite;
    pointer-events: none;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }

    @media (forced-colors: active) {
      content: none;
    }
  }
`,oi=g`
  0% { transform: rotate(0deg) scale(1.1); }
  10% { transform: rotate(20deg) scale(1.1); }
  20% { transform: rotate(-10deg) scale(1.1); }
  30% { transform: rotate(20deg) scale(1.1); }
  40% { transform: rotate(-10deg) scale(1.1); }
  50% { transform: rotate(20deg) scale(1.1); }
  60% { transform: rotate(-10deg) scale(1.1); }
  70% { transform: rotate(20deg) scale(1.1); }
  80% { transform: rotate(-10deg) scale(1.1); }
  90% { transform: rotate(10deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1.1); }
`,G=g`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,si=g`
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ci=g`
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,li=g`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,ui=g`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
`,di=g`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,ea=o.nav`
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--z-nav);
  display: flex;
  flex-direction: row;
  list-style: none;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-surface);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: var(--spacing-sm) var(--spacing-xl);
  margin: 0;
  font-weight: 600;
  font-size: 0.95rem;
  box-shadow: var(--shadow-sm);
  border-bottom: 1px solid var(--color-border);
  transition: transform var(--transition-normal);
  animation: ${di} 0.6s ease-out;

  &.nav-hidden {
    transform: translateY(-100%);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: 0.9rem;
  }
`,ta=o.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex: 0 0 auto;
  gap: var(--spacing-md);

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    justify-content: flex-start;
  }
`,na=o.div`
  color: var(--color-text-primary);
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast),
    border-color var(--transition-fast);
  border: 1px solid transparent;
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: 20px;
  cursor: pointer;
  position: relative;

  @media (hover: hover) {
    &:hover {
      color: var(--color-primary);
      background-color: var(--color-surface);
      border-color: var(--color-border);
    }
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    padding: 10px 14px;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    padding: var(--spacing-sm) var(--spacing-md);
  }
`,ra=o(L.Link)`
  text-decoration: none;
  white-space: nowrap;

  &.active ${na} {
    color: var(--color-on-primary);
  }
`,ia=o(c.span)`
  position: absolute;
  inset: 0;
  z-index: var(--z-base);
  border-radius: 20px;
  background: var(--color-primary);

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    border-radius: 50%;
  }
`,aa=o.span`
  position: relative;
  z-index: var(--z-content);
  display: inline-flex;
  align-items: center;
`,oa=o.div`
  color: var(--color-text-primary);
  font-weight: 800;
  font-size: 1.5rem;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  transition: filter var(--transition-fast);
  cursor: pointer;
  flex-shrink: 0;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-accent)
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  ${W}
  ${U}
  z-index: var(--z-sticky);
  display: flex;
  flex-wrap: nowrap;

  &::before {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &:hover {
    filter: brightness(1.1);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    font-size: 1.2rem;
    padding: var(--spacing-sm) var(--spacing-md);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    font-size: 1rem;
  }
`,sa=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  flex: 0 1 auto;
  gap: var(--spacing-sm);

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: none;
  }
`,ca=o.button`
  display: none;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  cursor: pointer;
  color: var(--color-text-primary);
  align-items: center;
  justify-content: center;
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: flex;
  }
`,la=o.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: calc(100vh - var(--nav-height-actual, var(--nav-height-mobile)));
  background: rgba(var(--color-black-rgb), 0.4);
  opacity: 0;
  visibility: hidden;
  transition:
    opacity var(--transition-normal),
    visibility var(--transition-normal);
  z-index: var(--z-content);

  &.open {
    opacity: 1;
    visibility: visible;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: block;
  }
`,ua=o.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: var(--color-surface);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-md) var(--spacing-lg);
  flex-direction: column;
  gap: var(--spacing-xs);
  transform: translateY(-10px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity var(--transition-normal),
    transform var(--transition-normal),
    visibility var(--transition-normal);
  z-index: var(--z-raised);

  &.open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: flex;
  }
`,da=o(L.Link)`
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--color-text-primary);
  font-weight: 600;
  font-size: 1rem;
  min-height: 48px;
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
  white-space: nowrap;

  svg {
    font-size: 1.2rem;
    color: var(--color-primary);
    flex-shrink: 0;
    width: 20px;
  }

  &.active {
    background: var(--color-primary);
    color: var(--color-on-primary);

    svg {
      color: var(--color-on-primary);
    }
  }
`,eo=parseInt(R.breakpoint.xl2,10)-1,K=parseInt(R.breakpoint.lg,10),to=H.English.map(e=>e.slug),no=()=>{let{language:e}=j(),{nav:t}=M(),r=ni(to),i=n(),o=I(`(max-width: ${eo}px)`),s=I(`(max-width: ${R.breakpoint.md})`),c=I(`(min-width: ${K}px)`),[l,u]=O.useState(!1),d=O.useRef(null),f=O.useRef(null),[m,h]=O.useState(!1);O.useEffect(()=>{let e=window.scrollY,t=!1,n=()=>{if(document.body.style.position===`fixed`){t=!1;return}if(window.innerWidth>=K){h(!1),t=!1;return}let n=window.scrollY,r=n-e;n<10?h(!1):r>4?h(!0):r<-4&&h(!1),e=n,t=!1},r=()=>{t||=(window.requestAnimationFrame(n),!0)};return window.addEventListener(`scroll`,r,{passive:!0}),()=>window.removeEventListener(`scroll`,r)},[]),O.useEffect(()=>{let e=d.current;if(!e)return;let t=()=>{let t=e.offsetHeight;document.documentElement.style.setProperty(`--nav-height-actual`,`${t}px`)};t();let n=new ResizeObserver(t);return n.observe(e),window.addEventListener(`resize`,t),()=>{n.disconnect(),window.removeEventListener(`resize`,t)}},[]),O.useEffect(()=>{let e=window.matchMedia(`(min-width: ${K}px)`),t=()=>u(!1);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),O.useEffect(()=>(l?(document.documentElement.style.overflow=`hidden`,document.body.style.overflow=`hidden`):(document.documentElement.style.overflow=``,document.body.style.overflow=``),()=>{document.documentElement.style.overflow=``,document.body.style.overflow=``}),[l]),O.useEffect(()=>{if(!l)return;let e=e=>{e.key===`Escape`&&(u(!1),f.current?.focus())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[l]);let g=()=>{u(!1)},_=e=>s&&e.offsetMobile!=null?e.offsetMobile:e.offset,v=e=>{switch(e){case`home`:return A.jsx(C,{});case`about`:return A.jsx(p,{});case`projects`:return A.jsx(a,{});case`contact`:return A.jsx(oe,{});default:return null}};return A.jsxs(ea,{ref:d,className:m?`nav-hidden`:``,"aria-label":t.mainAriaLabel,children:[A.jsxs(ta,{children:[A.jsx(ar,{onOpen:()=>u(!1)}),c&&A.jsx(ei,{}),A.jsx(er,{})]}),A.jsx(L.Link,{href:`#home`,to:H[e][0].slug,smooth:!i,offset:H[e][0].offset,duration:700,onClick:g,children:A.jsx(oa,{"data-text":`Derek.dev`,children:A.jsx(`span`,{children:`Derek.dev`})})}),A.jsx(sa,{"data-testid":`desktop-menu`,children:H[e].map((e,t)=>A.jsx(ra,{className:r===e.slug?`active`:void 0,"aria-current":r===e.slug?`location`:void 0,"aria-label":o?e.name:void 0,"data-testid":`nav-link-${e.slug}`,href:`#${e.slug}`,to:e.slug,smooth:!i,offset:_(e),duration:700,children:A.jsxs(na,{children:[r===e.slug&&A.jsx(ia,{layoutId:i?void 0:`nav-pill`}),A.jsx(aa,{children:o?v(e.slug):e.name})]})},t))}),A.jsx(ca,{ref:f,onClick:()=>u(!l),"aria-label":t.menuToggleLabel,"aria-expanded":l,children:A.jsx(ii,{$open:l})}),A.jsx(la,{className:l?`open`:``,onClick:()=>u(!1)}),A.jsxs(ua,{className:l?`open`:``,"data-testid":`mobile-menu`,children:[H[e].map((e,t)=>A.jsxs(da,{className:r===e.slug?`active`:void 0,"aria-current":r===e.slug?`location`:void 0,href:`#${e.slug}`,to:e.slug,smooth:!i,offset:_(e),duration:700,onClick:()=>u(!1),children:[v(e.slug),e.name]},t)),A.jsx(ti,{})]})]})},ro=g`
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.4); }
`,io=o.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--z-underlay);
  overflow: hidden;
  /* Stars are a night-sky motif: light theme (default, no data-theme attr)
     hides the whole field — invisible stars would still cost nothing to
     render either way since display:none skips layout/animation entirely. */
  display: none;

  [data-theme="dark"] & {
    display: block;
  }

  span {
    position: absolute;
    width: 2px;
    height: 2px;
    background: rgba(var(--color-white-rgb), 0.7);
    border-radius: 50%;
    animation: ${ro} 3s ease-in-out infinite;
    box-shadow: 0 0 6px 1px rgba(var(--color-white-rgb), 0.3);
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      animation: none;
    }
  }
`,q=(e=>{let t=e;return()=>(t=(t*9301+49297)%233280)/233280})(12345),ao=Array.from({length:60}).map(()=>({left:`${q()*100}%`,top:`${q()*100}%`,delay:`${q()*3}s`,size:q()>.7?`3px`:`2px`})),oo=()=>A.jsx(io,{children:ao.map((e,t)=>A.jsx(`span`,{style:{left:e.left,top:e.top,animationDelay:e.delay,width:e.size,height:e.size}},t))}),J=o.div`
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);

  ${({$glass:e})=>e&&f`
      background: rgba(var(--color-white-rgb), 0.03);
      border: 1px solid var(--color-border);
      backdrop-filter: blur(8px);
    `}

  ${({$bordered:e})=>e&&f`
      border: 1px solid var(--color-border);
    `}

  ${({$hoverable:e})=>e&&f`
      transition:
        border-color var(--transition-normal),
        background var(--transition-normal);

      &:hover {
        background: rgba(var(--color-white-rgb), 0.06);
        border-color: var(--color-primary);
      }
    `}
`,so=({html:e,className:t})=>A.jsx(`div`,{className:t,"data-testid":`rich-text`,dangerouslySetInnerHTML:{__html:e}}),co=o.article`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-3xl);
  align-items: center;
  padding: var(--spacing-3xl) 0;
  position: relative;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-2xl);
    padding: 10px 0 var(--spacing-2xl) 0;
  }
`,lo=o(c.div)`
  min-width: 0;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    order: 1;
  }
`,uo=o(c.div)`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  min-width: 0;
`,es=o.span`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: 0.45rem 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-primary);
  border: 1px solid var(--color-border);
  border-radius: 50px;
  align-self: flex-start;

  svg {
    width: 0.75rem;
    height: 0.75rem;
    flex-shrink: 0;
  }
`,ts=o.span`
  display: inline-block;
  color: var(--color-text-primary);
  -webkit-text-fill-color: var(--color-text-primary);
`,ns=o.span`
  display: inline-block;
  position: relative;
  padding-block-end: 0.15em;
  margin-block-end: -0.15em;
  background: linear-gradient(
    135deg,
    var(--color-text-primary) 0%,
    var(--color-primary) 50%,
    var(--color-accent) 100%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  ${W}
  ${U}

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: block;
  }
`,rs=o(so)`
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  line-height: 1.6;
  color: var(--color-text-secondary);
  max-width: min(500px, 100%);

  p {
    margin: 0 0 var(--spacing-md) 0;
  }

  p:last-child {
    margin-bottom: 0;
  }
`,is=o.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`,as=o(J).attrs({$glass:!0,$hoverable:!0,as:c.div})`
  min-width: 0;

  svg {
    width: 24px;
    height: 24px;
    color: var(--color-primary);
    flex-shrink: 0;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    flex-direction: row;
    align-items: flex-start;
    gap: var(--spacing-md);
    text-align: left;
    padding: var(--spacing-md) 0;
    background: transparent;
    border: none;
    border-bottom: 1px solid var(--color-border);
    border-radius: 0;
    backdrop-filter: none;

    &:last-child {
      border-bottom: none;
    }
  }
`,os=o.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,ss=o.h3`
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
`,cs=o.p`
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--color-text-secondary);
  margin: 0;
`,ls=o.div`
  position: relative;
  background: var(--color-terminal-bg);
  border: 1px solid var(--color-terminal-border);
  border-radius: var(--radius-xl);
  box-shadow: 0 24px 60px var(--color-terminal-shadow);
  overflow: hidden;
`,us=o.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: 14px 18px;
  background: var(--color-terminal-header-bg);
  border-bottom: 1px solid var(--color-terminal-border);
`,ds=o.div`
  display: flex;
  gap: 8px;
`,Y=o.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;

  &:nth-child(1) {
    background: var(--color-code-red);
  }

  &:nth-child(2) {
    background: var(--color-code-yellow);
  }

  &:nth-child(3) {
    background: var(--color-code-green);
  }
`,ec=o.span`
  font-family: "Fira Code", "Courier New", monospace;
  font-size: 0.85rem;
  color: var(--color-text-secondary);

  span {
    color: var(--color-primary);
    margin-right: 6px;
  }
`,tc=o.pre`
  margin: 0;
  padding: 24px;
  font-family: "Fira Code", "Courier New", monospace;
  font-size: clamp(0.7rem, 2vw, 0.8rem);
  line-height: 1.7;
  color: var(--color-code-text);
  overflow: auto;
  tab-size: 2;

  .comment {
    color: var(--color-code-comment);
  }

  .keyword {
    color: var(--color-code-keyword);
  }

  .type {
    color: var(--color-code-type);
  }

  .string {
    color: var(--color-code-string);
  }

  .property {
    color: var(--color-code-property);
  }

  .boolean {
    color: var(--color-code-boolean);
  }

  .variable {
    color: var(--color-code-variable);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    padding: 18px;
  }
`,nc=`<span class="comment">// Journey: From Electronics to Full-Stack</span>
<span class="keyword">class</span> <span class="type">Derek</span> {
  <span class="comment">// Foundation</span>
  <span class="property">foundation</span>: <span class="type">string</span>[] = [
    <span class="string">'Electronics'</span>, <span class="string">'C++'</span>, <span class="string">'OpenGL'</span>,
    <span class="string">'Embedded Systems'</span>
  ];

  <span class="comment">// Current Stack</span>
  <span class="property">stack</span>: <span class="type">string</span>[] = [
    <span class="string">'React'</span>, <span class="string">'Next.js'</span>, <span class="string">'TypeScript'</span>,
    <span class="string">'Supabase'</span>, <span class="string">'Cloud Technologies'</span>
  ];

  <span class="comment">// Philosophy</span>
  <span class="property">philosophy</span> = {
    <span class="variable">fullStack</span>: <span class="boolean">true</span>,
    <span class="variable">aiPartner</span>: <span class="boolean">true</span>,
    <span class="variable">qualityFocused</span>: <span class="boolean">true</span>
  };
}`,rc=()=>A.jsxs(ls,{"aria-hidden":`true`,children:[A.jsxs(us,{children:[A.jsxs(ds,{children:[A.jsx(Y,{}),A.jsx(Y,{}),A.jsx(Y,{})]}),A.jsxs(ec,{children:[A.jsx(`span`,{children:` >`}),`Code Terminal`]})]}),A.jsx(tc,{dangerouslySetInnerHTML:{__html:nc}})]}),ic=o.h1`
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 800;
  margin: 0;
  color: var(--color-text-primary);
  line-height: 1.1;
  position: relative;

  &:hover img {
    animation: ${oi} 4s infinite;
  }
`,ac=[v,i,r,nt],oc=({id:e})=>{let{about:t}=M();return A.jsxs(co,{id:e,children:[A.jsx(lo,{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:A.jsx(rc,{})}),A.jsxs(uo,{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:[A.jsxs(es,{children:[A.jsx(D,{}),t.journeyLabel]}),A.jsxs(ic,{as:`h2`,children:[A.jsx(ts,{children:t.journeyHeaderPlain}),` `,A.jsx(ns,{"data-text":t.journeyHeaderAccent,children:t.journeyHeaderAccent})]}),A.jsx(rs,{html:t.journeyParagraph}),A.jsx(is,{children:t.journeyFeatures.map((e,t)=>{let n=ac[t]??r;return A.jsxs(as,{initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:.2+t*.08},children:[A.jsx(n,{}),A.jsxs(os,{children:[A.jsx(ss,{children:e.title}),A.jsx(cs,{children:e.description})]})]},e.title)})})]})]})},sc=`data:image/webp;base64,UklGRiADAABXRUJQVlA4IBQDAACwEQCdASpIAEgAPmEwlEekIqIhIUoAgAwJaQAV4114f1+yIfcL7Z8qvODtU/4rexsnfRBzk6QLHR/oPTQzi/Qv/Z/wHwFfyL+u9af0Vf2SWwwH6V3uR4tAmjoEXq1/Gdlzs6OBL5BP4vqrLT0FlsIoKXrPmp3alsAPKKbGRnN3iOq6R479RU/QVvhufzhAA1wX8ZZqU4AA/v3AlDnDPt/7/Q3/S04Df8nYKr/g9IJrUJhp/As1NlviW64nlK/nYLhzagD+B48gLCe/2AGQW3LS6B8iehn/8INgsb71fyTJf8y+siRTprxg0uIrhUB8qngIEEPXwADEinlT8mJvmJUXnYe4K2YngiLtQDMCwmvTLC6JdUoBeVvp7K1OenhyC8D8KGodTP/KAqTXK7veQplTJWOmIiCQX6EEzSiuPifjv8Ss0eXZTB2F0iBfvs+7NThm1fkuEDy6sRvhhKO6Ok4lgNrqfOo6CrF6FBkHzgMeooBd0FR0jS9kN1q70SL52pUU/DsWr++3n7qGtcP+PKa2N/nqNHOO7qw2MYlbUeVrAhu2y5VWtRwfhOQAYLVtCxOtfZARmI/8/4MS+AQIHL1QMIeCZEXkkmLxPYu/ZMX/bDTaj6by3FZKG1jwUFk2kELa96OG2rWsHvRGitZluARypSRMS900JgAL8y9QfW//6y65bWUv/yFB9Shfr6Y6cr5sq40h3TIKZ+getT25DWLU3drDxhqbyaUzRH4OC5FDneaSsBQNZP9J5jExeGcvuLTqLwNTkB6BVcBIjahSJkgV83kcfdkWN57gl/Emp/j/jWgW4tPSacX1LNjtNHcj//8xR7gW+Ww4k+g0ndbbcr6tjTFYxzXffp+zXjDNKooyNF6E5bU/QQ1NOlPkOLaLTjpIZ/7sdxwX50jeSoXL+RZU+MeurMmrXdtmtnX7Lc27+l1f20ER6LmIuyuvPfT3B9MSpCIJPvjBRTvgZxIGi2H/oxYvIAU8U9iLo8N+ZGQHr6xiJg/mcLzk5toe/a6AxCZYxPdhkWLN+mSHlejgZL6gAAAAAA==`,cc=[{iconURL:`data:image/webp;base64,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`,iconWidth:72,iconHeight:72,id:`whatsApp`,link:`https://wa.me/353862013944`,name:`WhatsApp`,label:{English:`Chat with me instantly`,Polish:`Napisz do mnie od razu`,Spanish:`Escríbeme al instante`},accent:`#25D366`},{iconURL:sc,iconWidth:72,iconHeight:72,id:`gitHub`,link:`https://github.com/BoosterTech`,name:`GitHub`,label:{English:`Check out my code`,Polish:`Zobacz mój kod`,Spanish:`Echa un vistazo a mi código`},accent:`#64748b`},{iconURL:`data:image/webp;base64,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`,iconWidth:72,iconHeight:72,id:`linkedIn`,link:`https://www.linkedin.com/in/Dariusz-Podczasik`,name:`LinkedIn`,label:{English:`Let's connect professionally`,Polish:`Nawiążmy kontakt zawodowy`,Spanish:`Conectemos profesionalmente`},accent:`#0A66C2`},{iconURL:`data:image/webp;base64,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`,iconWidth:72,iconHeight:72,id:`email`,link:`mailto:boostertech@mail.com`,name:`Email`,label:{English:`Drop me a message`,Polish:`Wyślij mi wiadomość`,Spanish:`Envíame un mensaje`},accent:`#f59e0b`}],lc=o.section`
  max-width: var(--container-max-width);
  margin: var(--spacing-3xl) auto;
  padding: var(--spacing-3xl) var(--spacing-2xl);
  text-align: center;
  border-radius: 18px;
  border: 1px solid rgba(var(--color-cyan-rgb), 0.18);
  background: linear-gradient(
    135deg,
    rgba(var(--color-panel-rgb), 0.88) 0%,
    rgba(var(--color-panel-rgb), 0.68) 100%
  );
  box-shadow:
    0 24px 64px var(--color-contact-shadow),
    inset 0 1px 0 rgba(var(--color-white-rgb), 0.06);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  position: relative;
  overflow: hidden;
  z-index: var(--z-content);
  animation: ${G} 0.8s ease-out;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(
      90deg,
      transparent,
      var(--color-cyan),
      transparent
    );
    box-shadow: 0 0 20px rgba(var(--color-cyan-rgb), 0.6);
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
      linear-gradient(rgba(var(--color-cyan-rgb), 0.06) 1px, transparent 1px),
      linear-gradient(
        90deg,
        rgba(var(--color-cyan-rgb), 0.06) 1px,
        transparent 1px
      );
    background-size: 40px 40px;
    pointer-events: none;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    margin: var(--spacing-2xl) var(--spacing-lg);
    padding: var(--spacing-2xl) var(--spacing-lg);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    margin: var(--spacing-xl) var(--spacing-md);
    padding: 48px var(--spacing-md) var(--spacing-xl);
    border-radius: 14px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,uc=o.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-md);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-cyan);
  box-shadow: 0 0 10px var(--color-cyan);

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 80px;
    height: 1px;
    transform: translateY(-50%);
  }

  &::before {
    right: calc(100% + var(--spacing-sm));
    background: linear-gradient(270deg, var(--color-cyan), transparent);
  }

  &::after {
    left: calc(100% + var(--spacing-sm));
    background: linear-gradient(90deg, var(--color-cyan), transparent);
  }
`,dc=o.h2`
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  margin: 0 0 var(--spacing-sm) 0;
  color: var(--color-off-white);
  position: relative;
  z-index: var(--z-content);

  span {
    display: inline-block;
    position: relative;
    background: linear-gradient(
      135deg,
      var(--color-text-secondary) 0%,
      var(--color-primary) 40%,
      var(--color-accent) 100%
    );
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-size: 200% 200%;
    ${W}
    ${U}
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    font-size: clamp(1.5rem, 6vw, 2.25rem);
  }
`,el=o.p`
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: var(--color-slate);
  margin: 0 auto var(--spacing-2xl) auto;
  max-width: 520px;
  position: relative;
  z-index: var(--z-content);

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    margin-bottom: var(--spacing-xl);
  }
`,tl=o.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-lg);
  position: relative;
  z-index: var(--z-content);
  text-align: left;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    grid-template-columns: 1fr;
  }
`,X=o(J).attrs({as:`a`})`
  position: relative;
  padding: var(--spacing-lg);
  border-radius: 14px;
  background: var(--color-contact-tile-bg);
  border: 1px solid var(--color-contact-tile-border);
  text-decoration: none;
  transition: all 0.35s ease;

  &:hover,
  &:focus-visible {
    border-color: ${({$accent:e})=>e};
    box-shadow:
      0 16px 40px var(--color-contact-shadow),
      0 0 20px ${({$accent:e})=>e}33;
  }

  &:focus-visible {
    outline: 2px solid ${({$accent:e})=>e};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: border-color 0.2s ease;

    &:hover,
    &:focus-visible {
      transform: none;
    }
  }
`,nl=o.div`
  position: absolute;
  top: var(--spacing-lg);
  right: var(--spacing-lg);
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: var(--color-slate);
  transition: all 0.3s ease;

  svg {
    width: 18px;
    height: 18px;
  }

  ${X}:hover &,
  ${X}:focus-visible & {
    color: ${({$accent:e})=>e};
  }
`,rl=o.div`
  width: 64px;
  height: 64px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({$id:e})=>e===`gitHub`||e===`email`?`50%`:`14px`};
  background: var(--color-contact-tile-bg);
  border: 1px solid ${({$accent:e})=>e};
  box-shadow:
    inset 0 0 16px ${({$accent:e})=>e}33,
    0 0 20px ${({$accent:e})=>e}22;
  transition: all 0.35s ease;

  &::before {
    content: "";
    position: absolute;
    inset: -8px;
    border: 1px dashed ${({$accent:e})=>e}55;
    border-radius: ${({$id:e})=>e===`gitHub`||e===`email`?`50%`:`18px`};
    pointer-events: none;
  }

  img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    border-radius: ${({$id:e})=>e===`gitHub`?`50%`:`0`};
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    width: 56px;
    height: 56px;

    img {
      width: 28px;
      height: 28px;
    }
  }
`,il=o.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-off-white);
  margin: var(--spacing-xs) 0 0 0;
`,al=o.p`
  font-size: 0.85rem;
  color: var(--color-slate);
  margin: 0;
`,ol=({id:e})=>{let{contact:t}=M(),{language:n}=j();return A.jsxs(lc,{id:e,children:[A.jsx(uc,{"aria-hidden":`true`}),A.jsxs(dc,{children:[t.headerPlain,` `,A.jsx(`span`,{"data-text":t.headerAccent,children:t.headerAccent})]}),A.jsx(el,{children:t.contactParagraph}),A.jsx(tl,{children:cc.map(e=>{let t=!e.link.startsWith(`mailto:`);return A.jsxs(X,{href:e.link,target:t?`_blank`:void 0,rel:t?`noopener noreferrer`:void 0,$accent:e.accent,children:[A.jsx(nl,{$accent:e.accent,"aria-hidden":`true`,children:A.jsx(de,{})}),A.jsx(rl,{$id:e.id,$accent:e.accent,children:A.jsx(`img`,{src:e.iconURL,alt:``,width:e.iconWidth,height:e.iconHeight,loading:`lazy`})}),A.jsx(il,{children:e.name}),A.jsx(al,{children:e.label[n]})]},e.id)})})]})},sl=o.footer`
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    225deg,
    var(--color-footer-bg-start) 0%,
    var(--color-footer-bg-end) 100%
  );
  animation: ${di} 0.8s ease-out;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      transparent,
      var(--color-cyan),
      var(--color-cyan-light),
      var(--color-cyan),
      transparent
    );
    box-shadow: 0 0 20px rgba(var(--color-cyan-rgb), 0.6);
    z-index: var(--z-raised);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cl=o.div`
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: var(--spacing-sm) var(--spacing-xl);
  padding-bottom: calc(var(--spacing-sm) + env(safe-area-inset-bottom, 0px));
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    "brand"
    "copyright";
  gap: var(--spacing-sm) var(--spacing-lg);
  align-items: center;
  position: relative;
  z-index: var(--z-content);

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    grid-template-columns: 1fr;
    grid-template-areas:
      "brand"
      "copyright";
    text-align: center;
    gap: var(--spacing-lg);
  }
`,ll=o.div`
  grid-area: brand;
  text-align: left;
  transform: translateY(4px);

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    text-align: center;
  }
`,ul=o.h2`
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-off-white);
  margin: 0 0 var(--spacing-xs) 0;
  display: inline-block;
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 96px;
    height: 2px;
    background: linear-gradient(
      90deg,
      var(--color-cyan) 0%,
      rgba(var(--color-cyan-rgb), 0.6) 45%,
      rgba(var(--color-cyan-rgb), 0.25) 75%,
      transparent 100%
    );
    margin-top: var(--spacing-xs);
    clip-path: polygon(0 0, 100% 42%, 100% 58%, 0 100%);
  }
`,dl=o.p`
  font-size: 0.8rem;
  color: var(--color-slate);
  margin: 0;
  line-height: 1.5;
`,eu=o.p`
  grid-area: copyright;
  color: var(--color-slate);
  font-size: 0.75rem;
  text-align: center;
  margin: var(--spacing-xs) 0 0 0;
  padding-top: var(--spacing-xs);
  border-top: 1px solid var(--color-footer-border);
`,tu=o.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 50%;
  opacity: var(--color-footer-texture-opacity);
  pointer-events: none;
  background-image:
    linear-gradient(rgba(var(--color-cyan-rgb), 0.05) 1px, transparent 1px),
    linear-gradient(
      90deg,
      rgba(var(--color-cyan-rgb), 0.05) 1px,
      transparent 1px
    );
  background-size: 52px 52px;
  mask-image: linear-gradient(
    270deg,
    rgba(var(--color-black-rgb), 0.5) 0%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    270deg,
    rgba(var(--color-black-rgb), 0.5) 0%,
    transparent 100%
  );
`,nu=o.div`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 50%;
  opacity: var(--color-footer-texture-opacity);
  pointer-events: none;
  background-image: radial-gradient(
    circle,
    var(--color-cyan) 1px,
    transparent 1.5px
  );
  background-size: 19px 19px;
  mask-image: linear-gradient(
    90deg,
    rgba(var(--color-black-rgb), 0.4) 0%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    rgba(var(--color-black-rgb), 0.4) 0%,
    transparent 100%
  );
`,ru=()=>{let{footer:e}=M(),t=new Date().getFullYear();return A.jsxs(sl,{id:`footer`,children:[A.jsx(tu,{"aria-hidden":`true`}),A.jsx(nu,{"aria-hidden":`true`}),A.jsxs(cl,{children:[A.jsxs(ll,{children:[A.jsx(ul,{children:`Derek.dev`}),A.jsx(dl,{children:e.tagline})]}),A.jsxs(eu,{children:[`© `,t,` Derek.dev · `,e.rightsReserved]})]})]})},iu=f`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  min-height: 44px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--radius-md);
  transition:
    color var(--transition-normal),
    background var(--transition-normal),
    border-color var(--transition-normal),
    box-shadow var(--transition-normal),
    transform var(--transition-normal);

  &:active {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`,au=f`
  color: var(--color-white);
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-accent)
  );
  border: 1px solid transparent;
  box-shadow: var(--shadow-sm);

  &:hover {
    box-shadow: var(--shadow-lg);
    color: var(--color-white);
    border-color: var(--color-white);
  }
`,ou=f`
  color: var(--color-text-primary);
  background: transparent;
  border: 1px solid var(--color-border);

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background: rgba(var(--color-primary-rgb, var(--color-primary)), 0.08);
  }
`,su=f`
  color: var(--color-white);
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-accent)
  );
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);

  &:hover {
    color: var(--color-primary);
    border-color: var(--color-primary);
    background: transparent;
    box-shadow: none;
  }
`,cu=f`
  ${iu}
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: 0.95rem;

  ${({$variant:e})=>e===`primary`?au:e===`outline`?ou:su}

  ${({$size:e})=>e===`sm`&&f`
      min-height: 36px;
      padding: var(--spacing-xs) var(--spacing-md);
      font-size: 0.85rem;

      svg {
        width: 14px;
        height: 14px;
      }
    `}

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    font-size: 0.9rem;
    padding: var(--spacing-xs) var(--spacing-md);
    justify-content: center;
    width: 100%;
  }
`,Z=o.a`
  ${cu}
`,lu=o(L.Link)`
  ${cu}
`,uu=o.span`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: 0.45rem 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: transparent;
  background: linear-gradient(
    135deg,
    var(--color-primary) 0%,
    var(--color-accent) 100%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: 50px;
  margin-bottom: var(--spacing-md);
  ${U}

  svg {
    color: var(--color-primary);
    width: 0.75rem;
    height: 0.75rem;
    flex-shrink: 0;
  }
`,du=o.h1`
  font-size: clamp(1.5rem, 8vw, 4.5rem);
  font-weight: 800;
  line-height: 1.05;
  color: var(--color-text-primary);
  margin: 0 0 var(--spacing-sm) 0;
`,ed=o.span`
  display: inline-block;
  position: relative;
  padding-block-end: 0.15em;
  margin-block-end: -0.15em;
  background: linear-gradient(
    135deg,
    var(--color-text-secondary) 0%,
    var(--color-primary) 40%,
    var(--color-accent) 100%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  ${W}
  ${U}
`,td=o.p`
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--color-primary);
  margin: 0 0 var(--spacing-md) 0;
`,nd=o.p`
  font-size: clamp(1.1rem, 2.5vw, 1.35rem);
  font-weight: 400;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: var(--spacing-xl) 0 0 0;
  max-width: 520px;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    max-width: none;
  }
`,rd=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xl);

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    justify-content: center;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    flex-direction: column;
    align-items: stretch;
  }
`,id=g`
   0%{
  border-radius: 65% 35% 67% 33% / 65% 36% 64% 35%  ;
}
50%{
   border-radius: 34% 66% 31% 69% / 36% 61% 39% 64%  ;
}
100%{
    border-radius: 65% 35% 67% 33% / 65% 36% 64% 35%  ;
}
`,ad=o.section`
  padding: var(--nav-height-actual, var(--nav-height)) 0 var(--spacing-3xl) 0;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    padding: var(--nav-height-actual, var(--nav-height-mobile)) 0
      var(--spacing-2xl) 0;
  }
  width: 100%;
  animation: ${G} 0.8s ease-out;
`,od=o.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--spacing-3xl);
  align-items: center;
  align-content: center;
  min-height: calc(100vh - var(--nav-height-actual, var(--nav-height)));
  margin-bottom: var(--spacing-3xl);

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-2xl);
    min-height: calc(
      100vh - var(--nav-height-actual, var(--nav-height-mobile))
    );
    text-align: center;
    padding-top: var(--spacing-xl);
  }

  @media (max-height: 500px) {
    min-height: auto;
  }
`,sd=o.div`
  min-width: 0;
  animation: ${si} 0.8s ease-out 0.2s both;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    order: 2;
    animation: ${G} 0.8s ease-out 0.4s both;
  }
`,cd=o.div`
  width: 300px;
  height: 300px;
  position: relative;
  box-shadow:
    0 8px 32px rgba(var(--color-black-rgb), 0.18),
    0 2px 8px rgba(var(--color-black-rgb), 0.08);
  animation:
    ${ci} 0.8s ease-out 0.3s both,
    ${id} 12s ease-in-out infinite 1s;

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 280px;
    height: 280px;
    background: radial-gradient(
      circle,
      rgba(var(--color-white-rgb), 0.45) 0%,
      var(--color-primary) 25%,
      var(--color-accent) 60%,
      rgba(var(--color-black-rgb), 0.08) 85%,
      transparent 100%
    );
    border-radius: 50%;
    z-index: var(--z-underlay);
    opacity: 0.38;
    filter: blur(32px);
    animation: spin 20s linear infinite;
  }

  @keyframes spin {
    from {
      transform: translate(-50%, -50%) rotate(0deg);
    }
    to {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    order: 1;
    margin: 0 auto var(--spacing-xl) auto;
    animation:
      ${G} 0.8s ease-out 0.2s both,
      ${id} 12s ease-in-out infinite 1s;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    width: 230px;
    height: 230px;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.xxs}) {
    width: 190px;
    height: 190px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::before {
      animation: none;
    }
  }
`,ld=o.img`
  position: absolute;
  top: 0;
  left: 0;
  z-index: var(--z-raised);
  width: 100%;
  height: 100%;
  object-fit: cover;
  box-shadow:
    0 0 40px 14px rgba(var(--color-tooltip-rgb), 0.35),
    0 8px 32px rgba(var(--color-white-rgb), 0.18),
    0 2px 8px rgba(var(--color-black-rgb), 0.08);
  border-radius: inherit;
  border: 1px solid var(--color-primary);
  transition:
    opacity 0.4s ease,
    transform var(--transition-normal);
`,ud=g`
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  40%,
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
`,dd=o.video`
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
  opacity: ${e=>+!!e.$active};
  pointer-events: ${e=>e.$active?`auto`:`none`};
  transition: opacity 0.35s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ef=o.p`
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

  ${e=>e.$fading&&`opacity: 0; transform: translateX(-50%) translateY(6px);`}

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
`,tf=o.button`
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
    animation: ${ud} 6s ease-out infinite;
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
    animation: ${li} 0.8s linear infinite;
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
`,nf=o(tf)`
  &::after {
    content: none;
  }

  svg {
    margin-left: 0;
  }
`,rf=`/Software_Engineer_Portfolio/talking_portrait/profile_dark_en.mp4`,af=`/Software_Engineer_Portfolio/talking_portrait/profile_dark_en.vtt`,of=3500,sf=500,cf=()=>{let{home:e}=M(),n=O.useRef(null),r=O.useRef(null),[i,a]=O.useState(`idle`),[o,s]=O.useState(``),[c,l]=O.useState(!1),u=i===`loading`;O.useEffect(()=>()=>clearTimeout(r.current),[]),O.useEffect(()=>(document.documentElement.classList.toggle(`portrait-playing`,i===`playing`),()=>document.documentElement.classList.remove(`portrait-playing`)),[i]),O.useEffect(()=>{if(i!==`playing`)return;let e=n.current?.textTracks?.[0];if(!e)return;e.mode=`hidden`;let t=()=>s(e.activeCues?.[0]?.text??``);return t(),e.addEventListener(`cuechange`,t),()=>e.removeEventListener(`cuechange`,t)},[i]);let d=()=>{clearTimeout(r.current),s(``),l(!1),a(`loading`);try{n.current?.play()?.catch(()=>a(`idle`))}catch{a(`idle`)}},f=()=>{let e=n.current;e&&(e.pause(),e.currentTime=0),r.current=setTimeout(()=>{l(!0),r.current=setTimeout(()=>{s(``),l(!1)},sf)},of),a(`idle`)};return A.jsxs(A.Fragment,{children:[A.jsx(dd,{ref:n,"data-testid":`talking-portrait-video`,src:rf,playsInline:!0,preload:`metadata`,$active:i===`playing`,"aria-label":e.hearMeLabel,"aria-hidden":i!==`playing`,onPlaying:()=>a(`playing`),onEnded:f,onError:()=>a(`idle`),onClick:f,children:A.jsx(`track`,{kind:`captions`,srcLang:`en`,label:e.captionsLabel,src:af})}),A.jsx(ef,{"aria-live":`polite`,"aria-atomic":`true`,hidden:!o,$fading:c,children:o}),i===`playing`?A.jsx(nf,{onClick:f,"aria-label":e.stopPortraitLabel,children:A.jsx(t,{"aria-hidden":!0})}):A.jsx(tf,{onClick:d,"aria-label":e.hearMeLabel,"aria-busy":u,disabled:u,children:u?A.jsx(`span`,{className:`spinner`}):A.jsx(y,{"aria-hidden":!0})})]})},lf=`data:image/webp;base64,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`,uf=o(c.div).attrs(({$variants:e})=>({variants:e}))`
  margin-top: var(--spacing-3xl);
  width: 100%;
  max-width: var(--container-max-width);
  margin-left: auto;
  margin-right: auto;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  display: grid;
  grid-template-columns: minmax(200px, 260px) 1fr;
  gap: var(--spacing-2xl);
  align-items: center;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    grid-template-columns: 1fr;
    padding: var(--spacing-lg);
  }
`,df=o.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
`,ep=o.span`
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-primary);

  svg {
    transform: translateY(3px);
  }
`,tp=o.p`
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin: 0;
`,np=o(c.div)`
  display: flex;
  gap: var(--spacing-md);
  overflow-x: auto;
  scroll-snap-type: x proximity;
  padding: var(--spacing-sm) var(--spacing-lg);
  margin: 0 calc(-1 * var(--spacing-lg));
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-black-rgb), 1) 8%,
    rgba(var(--color-black-rgb), 1) 92%,
    transparent
  );
  mask-image: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-black-rgb), 1) 8%,
    rgba(var(--color-black-rgb), 1) 92%,
    transparent
  );

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    overflow: visible;
    scroll-snap-type: none;
    margin: 0;
    padding: var(--spacing-sm) 0;
    -webkit-mask-image: none;
    mask-image: none;
  }
`,rp=o(c.div)`
  flex: 0 0 auto;
  scroll-snap-align: start;
  width: clamp(120px, 38vw, 150px);
  min-height: 84px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-md);
  background: rgba(var(--color-white-rgb), 0.04);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-text-primary);
  transition:
    border-color var(--transition-normal),
    background var(--transition-normal);

  &:hover {
    border-color: var(--color-accent);
    background: rgba(var(--color-tooltip-rgb), 0.12);
  }

  @media (min-width: ${({theme:e})=>e.breakpoint.lg}) {
    width: 100%;
  }
`,ip=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-text-primary);

  svg {
    color: var(--color-accent);
    font-size: 1.4rem;
    flex-shrink: 0;
  }
`,ap=o.span`
  font-size: 0.7rem;
  color: var(--color-text-secondary);
  line-height: 1.4;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: none;
  }
`,op=o(c.div)`
  flex: 0 0 auto;
  scroll-snap-align: start;
  width: clamp(120px, 38vw, 150px);
  min-height: 84px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-md);
  background: linear-gradient(
    135deg,
    rgba(var(--color-tooltip-rgb), 0.2),
    rgba(var(--color-tooltip-rgb), 0.05)
  );
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-lg);
  color: var(--color-text-primary);

  @media (min-width: ${({theme:e})=>e.breakpoint.lg}) {
    width: 100%;
  }
`,sp=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  font-size: 0.78rem;
  font-weight: 700;

  svg {
    color: var(--color-primary);
    font-size: 1.4rem;
    flex-shrink: 0;
    transform: translateY(3px);
  }
`,cp=o.span`
  font-size: 0.7rem;
  color: var(--color-text-secondary);
  line-height: 1.4;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: none;
  }
`,lp=parseInt(R.breakpoint.xl,10),up=e=>e<lp?{radius:150,cardWidth:88,cardHeight:74,iconSize:28,fontSize:11,centerSize:92}:{radius:190,cardWidth:100,cardHeight:84,iconSize:34,fontSize:12,centerSize:108},dp=g`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`,em=g`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`,tm=o.div`
  position: relative;
  margin: 0 auto;
`,nm=o.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: var(--z-base);
  pointer-events: none;
  overflow: visible;

  line {
    stroke-linecap: round;
  }
`,rm=o.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  transform: translate(-50%, -50%);
  z-index: var(--z-raised);
  pointer-events: none;
`,im=o(c.div)`
  position: relative;
  z-index: var(--z-content);
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: radial-gradient(
    circle at 35% 35%,
    rgba(var(--color-white-rgb), 0.35) 0%,
    rgba(var(--color-tooltip-rgb), 0.35) 45%,
    rgba(var(--color-panel-rgb), 0.85) 100%
  );
  border: 1px solid rgba(var(--color-white-rgb), 0.18);
  box-shadow:
    inset 0 0 30px rgba(var(--color-white-rgb), 0.1),
    0 0 40px 8px rgba(var(--color-tooltip-rgb), 0.25);
  backdrop-filter: blur(12px);
  pointer-events: auto;

  img {
    width: ${({$size:e})=>e*.42}px;
    height: ${({$size:e})=>e*.42}px;
    object-fit: contain;
  }
`,am=o.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: ${({$width:e})=>e}px;
  height: ${({$height:e})=>e}px;
  z-index: var(--z-raised);
  pointer-events: none;
`,om=o.div`
  width: 100%;
  height: 100%;
  will-change: transform;
  animation: ${dp} 4s ease-in-out infinite;
  animation-delay: ${({$delay:e})=>e}s;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,sm=o(c.div)`
  width: 100%;
  height: 100%;
  border-radius: 18px;
  background: transparent;
  border: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  pointer-events: auto;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  ${({$isCircleCard:e,$isPadded:t,$hasLabel:n})=>(e||n)&&f`
      border-radius: 50%;
      background: var(--color-white);
      border: 1px solid var(--color-accent);
      box-shadow:
        0 0 0 1px rgba(var(--color-cyan-rgb), 0.25),
        0 6px 18px var(--color-shadow);
      padding: ${t?`10px`:`0`};

      ${n&&f`
          flex-direction: row;
          gap: 4px;
          white-space: nowrap;

          img {
            width: auto;
            height: 28%;
            flex-shrink: 0;
          }
        `}
    `}
`,cm=o.span`
  font-size: ${({$fontSize:e})=>e}px;
  font-weight: 700;
  color: ${({$onLight:e})=>e?`var(--color-black)`:`var(--color-text-primary)`};
  text-align: center;
  line-height: 1.2;
`,lm=o.div`
  display: none;
  overflow: hidden;
  width: 100%;
  min-width: 0;
  padding: var(--spacing-md) 0;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-black-rgb), 1) 12%,
    rgba(var(--color-black-rgb), 1) 88%,
    transparent
  );
  mask-image: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-black-rgb), 1) 12%,
    rgba(var(--color-black-rgb), 1) 88%,
    transparent
  );

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: block;
  }

  @media (prefers-reduced-motion: reduce) {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }
`,um=o.div`
  display: flex;
  gap: var(--spacing-md);
  width: max-content;
  animation: ${em} 28s linear infinite;
  animation-play-state: ${({$paused:e})=>e?`paused`:`running`};

  @media (hover: hover) {
    &:hover {
      animation-play-state: paused;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,dm=o(c.div)`
  flex: 0 0 auto;
  width: 76px;
  height: 76px;
  border-radius: 18px;
  background: transparent;
  border: none;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;

  img {
    flex: 1;
    min-height: 0;
    width: 100%;
    object-fit: contain;
  }

  ${({$isCircleCard:e,$isPadded:t,$hasLabel:n})=>(e||n)&&f`
      border-radius: 50%;
      background: var(--color-white);
      border: 1px solid var(--color-accent);
      box-shadow:
        0 0 0 1px rgba(var(--color-cyan-rgb), 0.25),
        0 6px 18px var(--color-shadow);
      padding: ${t?`8px`:`0`};

      ${n&&f`
          flex-direction: row;
          gap: 4px;
          white-space: nowrap;

          img {
            flex: none;
            width: auto;
            height: 28%;
          }
        `}
    `}
`,eh=()=>{let[e,t]=O.useState(window.innerWidth);return O.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>t(window.innerWidth))};return window.addEventListener(`resize`,n),()=>{window.removeEventListener(`resize`,n),e&&cancelAnimationFrame(e)}},[]),e},th=parseInt(R.breakpoint.lg,10),nh=({technologies:e,centerIcon:t,centerIconWidth:n,centerIconHeight:r,centerLabel:i=`Next.js`})=>{let a=eh(),o=I(`(hover: hover)`),s=a<=th,c=[`redux`,`typescript`,`react`,`vercel`,`supabase`,`react-query`,`styled`],l=[`react`,`vercel`,`supabase`,`styled`,`react-query`],u=O.useRef(null),[d,f]=O.useState(2**53-1),[p,m]=O.useState(!1),h=O.useRef(null),g=O.useRef(null),_=()=>{if(clearTimeout(h.current),p)return m(!1);m(!0),h.current=setTimeout(()=>m(!1),4e3)};O.useEffect(()=>()=>clearTimeout(h.current),[]),O.useEffect(()=>{if(!p)return;let e=e=>{g.current?.contains(e.target)||m(!1)};return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[p]);let{radius:v,cardWidth:y,cardHeight:b,centerSize:x}=O.useMemo(()=>up(a),[a]),ee=v*2+y+40,te=y+80,S=Math.min(ee,Math.max(d,te)),C=(S-y-40)/2,w=S/2;O.useEffect(()=>{let e=u.current?.parentElement;if(!e)return;let t=()=>{let t=e.getBoundingClientRect();f(Math.min(t.width,t.height))};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s]);let T=O.useMemo(()=>{let t=e.length,n=Math.PI*2/t;return e.map((e,t)=>{let r=t*n-Math.PI/2;return{x:Math.cos(r)*C,y:Math.sin(r)*C}})},[e,C]),E=[{id:`__center`,name:i,icon:t,iconWidth:n,iconHeight:r,isCenter:!0},...e];return A.jsxs(A.Fragment,{children:[!s&&A.jsxs(tm,{ref:u,className:`orbit-desktop`,style:{width:S,height:S},children:[A.jsxs(nm,{viewBox:`0 0 ${S} ${S}`,children:[A.jsx(`g`,{id:`line-glow`,children:T.map((e,t)=>{let n=w+e.x,r=w+e.y;return A.jsx(`line`,{x1:w,y1:w,x2:n,y2:r,stroke:`var(--color-cyan)`,strokeWidth:`5`,strokeOpacity:`0.15`,strokeLinecap:`round`},`glow-${t}`)})}),A.jsx(`g`,{id:`line-core`,children:T.map((e,t)=>{let n=w+e.x,r=w+e.y;return A.jsx(`line`,{x1:w,y1:w,x2:n,y2:r,stroke:`var(--color-cyan-light)`,strokeWidth:`1.5`,strokeOpacity:`0.5`,strokeLinecap:`round`},`core-${t}`)})})]}),A.jsx(rm,{$size:x,children:A.jsx(im,{$size:x,initial:{scale:.7,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0},transition:{duration:.6,ease:`easeOut`},whileHover:{scale:1.05},children:A.jsx(`img`,{src:t,alt:i,width:n,height:r})})}),e.map((e,t)=>{let{x:n,y:r}=T[t];return A.jsx(am,{$width:c.includes(e.id)?Math.min(y,b):y,$height:c.includes(e.id)?Math.min(y,b):b,style:{left:`50%`,top:`50%`,transform:`translate(-50%, -50%) translate(${n}px, ${r}px)`},children:A.jsx(om,{$delay:t*.4,children:A.jsxs(sm,{$isCircleCard:c.includes(e.id),$isPadded:l.includes(e.id),$hasLabel:e.showLabel,initial:{opacity:0,scale:0},whileInView:{opacity:1,scale:1},viewport:{once:!0},whileHover:{scale:1.35},transition:{duration:.5,delay:.3+t*.06,type:`spring`,stiffness:200},children:[typeof e.icon==`string`?A.jsx(`img`,{src:e.icon,alt:e.name,width:e.iconWidth,height:e.iconHeight}):e.icon,e.showLabel&&A.jsx(cm,{$fontSize:13,$onLight:!0,children:e.name})]})})},e.id||e.name)})]}),s&&A.jsx(lm,{ref:g,children:A.jsx(um,{$paused:p,onClick:_,children:[0,1].map(e=>E.map(t=>A.jsxs(dm,{"aria-hidden":e===1||void 0,$isCircleCard:t.isCenter||c.includes(t.id),$isPadded:t.isCenter||l.includes(t.id),$hasLabel:t.showLabel,whileHover:o?{scale:1.15}:void 0,children:[typeof t.icon==`string`?A.jsx(`img`,{src:t.icon,alt:t.isCenter||t.showLabel?``:t.name,width:t.iconWidth,height:t.iconHeight}):t.icon,t.showLabel&&A.jsx(cm,{$fontSize:12,$onLight:!0,children:t.name})]},`${e}-${t.id||t.name}`)))})})]})},rh=o(c.section).attrs(({$variants:e})=>({variants:e}))`
  width: 100%;
  padding: var(--spacing-3xl) 0;
  background: transparent;
  overflow: hidden;
  position: relative;
`,ih=o.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
  gap: var(--spacing-3xl);
  align-items: center;
  max-width: var(--container-max-width);
  margin: 0 auto;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-2xl);
  }
`,ah=o.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  min-width: 0;
`,oh=o.span`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: 0.45rem 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-primary);
  border: 1px solid var(--color-border);
  border-radius: 50px;
  align-self: flex-start;

  svg {
    width: 0.75rem;
    height: 0.75rem;
    flex-shrink: 0;
  }
`,sh=o.h2`
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-text-primary);
  margin: 0;
`,ch=o.span`
  display: inline-block;
`,lh=o.span`
  display: inline-block;
  position: relative;
  padding-block-end: 0.15em;
  margin-block-end: -0.15em;
  background: linear-gradient(
    135deg,
    var(--color-primary) 0%,
    var(--color-accent) 100%
  );
  background-size: 200% 200%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  ${W}

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: block;
  }
`,uh=o.p`
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: min(500px, 100%);
  margin: 0;
`,dh=o.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`,eg=o(J).attrs(({$variants:e})=>({variants:e,$glass:!0,$hoverable:!0,as:c.div}))`
  align-items: center;
  min-width: 0;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    flex-direction: row;
    gap: var(--spacing-md);
    text-align: left;
    padding: var(--spacing-md) 0;
    background: transparent;
    border: none;
    border-bottom: 1px solid var(--color-border);
    border-radius: 0;
    backdrop-filter: none;

    &:last-child {
      border-bottom: none;
    }
  }
`,tg=o.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  font-size: 1.5rem;
  flex-shrink: 0;

  svg {
    width: 24px;
    height: 24px;
  }
`,ng=o.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,rg=o.span`
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-text-primary);
`,ig=o.span`
  font-size: 0.75rem;
  color: var(--color-text-secondary);
`,ag=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 500px;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl2}) {
    min-height: auto;
    order: 2;
  }
`,og=[{id:`react`,name:`React`,icon:`/Software_Engineer_Portfolio/assets/react_wordmark_light-BoUAt6oJ.svg`,iconWidth:600,iconHeight:180},{id:`typescript`,name:`TypeScript`,icon:`data:image/webp;base64,UklGRsYFAABXRUJQVlA4ILoFAAAwIgCdASqgAKAAPmEwlUekIyIhJJW4SIAMCWVu4XVJ3HkvVdtHhgOyvIP6gOWZ/VX3AfsP6gP2e9Cv9IPcB/hPUA/YXrAP0z9gD+Af3f//+t37FP7jfsh7VX//zR38IPAn+49EB6IPifzfkB/a/BPaw/yO8Ecf/a3jK+pfmh/63jYe9vYA/O/n3Z4/or/rf4v4Df1V/4/YL9Gn9mRQCJCaTvIdMEeRITSd5DpgjyJCXNSwOzt0nX9K963OKMQfxB4hJHXfeR1FR5vNJzoHB/pJBiPbT6BuYHQ3/glfcZzCfXLlhmMICWI796fEI/m1GA1sJQtB63I2aFZuqlkYeMbqR7WkJFQwippRNJ3kOmCPIkJpO8h0wR5EcgAA/v+/QAAxSICv/et6E5C3G/H3CoZ3ZCadNQ3qm+36an+8NHvySJPqf53DTeTryuT1aHK13+qlKeOSfHXmUpd9LQU1V6YlF9nx9HiF1pTPBTUj7FyR0WBs807PixgBj5sB5B14/U5sLzwPOwQST8hKdXLR+Lt35tO1lFCz/EvvGlP2V+MJOQRhB1HhsodIJqTPiRAFjQHud2K3Vsbu6HqnpAXp4dhzWe4p8R5IQiFsfR/eXZ5o2EyuJi5cLcW6D5Oz5ACLw15Y1FKoa1blmPtCPYwI/zrGi8sUoMNKerAxAa1uhao7iPAGT0+HuplegilmEMxM7WrzZYYYZMfGpzdHl3siUc81Odz/maAzbTNOhdyY58Mjjs+hxCjnC7s5AMn1V5Gd8U0Fr6mKOf/DiJ3qe2N8Tw5WP8OrTGOaYk4uTUbdzpKbv/UqrY28tJztlDSh/W1KelfPrLTmbeXhP+Mxylhs+wJRMyfSJ0S3fDdpcN/tHYwBv6+kl25uTRu2O7yjNYQoqS4usWLcqNpypnITIxKZ6PXvMgGy92i18gpjotRqOQJaiq/SsoAHy57A4gsRM7QOcuQDCwHCp0UzdCoNnDujmmM7Vm83FQ5yyjMeO43se1hq016DnWKt2dX8WzDW77iaz3EGYnwCsH+MFZk2BNwfQTuQrqbleLa45zvsohpk1wNMc/reeVZj0K6giAlpSD1Hn7/F4ZzKSYf9YXjhnH1vyDYrheClenfDPNV/OfYdta18rkFw/Fc/hr/8stXC3iXVtGO7kFWlWjyBCsp5tm1o8l2nUzGruz/+O36B6NE/badTQ1Utq4MYsRyJbsZqHhQYU+Uf+u17LbixzPbvCbAP8VEc8sQCnddtpj9GYrd18FKenrDCMwGDbFPwND9PO9C39U4/Zn0m/dsTF9q0uSwDZ1/Psv0PXmVgJ5O9PNAbrH9zBOxsARGqMMZrv9rZz2nOu1AzPc9X57PN0exohQY3Tlr/WOmZN05eAvtkDUuCi/4ZLZe6d5/kMh0BeEyiP7H+kvPqPf0m/3ocwOXsqqO34uimRxihcMKD/yJ+HVx0pIbA/fLgBR/Ei4FufmeA9lv5vDih4+5wu+LZIAJyd/zC3bXrrkp/ogUx12aVsEU7JU+yO9f5Oao8OodV+3wsKDFFlpdKO6/WLRtYoo731ofvFUCk/Do3j/sFm6Q/fa6taYHRq+prY1HfKoYSt7X4S1fN5JBSmEfdV37SwtY3bp6vBbeltqAHGhctSLV/QxGjd/9LSsvYoPkhX5r8gWVx7gUA3s6zL/7kGwETASTku5OrP4AJrLgX8zuXdsFaA4XmEPsJGTfRrs0S2Y5LRmXI0PK2CMfRtggtJ6EZOC6V4wXIHNFjtDbMhGShNikxXwpAuR/wsOPzzCgXUfJIR9/gj/v3aFt1Bz8qIMWPxKSI3r8AxDDjE4A1orHJZq24wQIPWcd6t9HXdL1a5iyZK0Dik40u1ATwHDkq/2EBfJyI0q6pdzW2e/bcTI7cS99s8VoNhXb0MGtZsVc3V0Y2Emzh7JHManKbsrvYWS+rkyQqC+VjsCmtrErG8gAAAAAAAA==`,iconWidth:160,iconHeight:160},{id:`redux`,name:`Redux`,icon:`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools--%3e%3csvg%20width='800px'%20height='800px'%20viewBox='0%20-6%20256%20256'%20xmlns='http://www.w3.org/2000/svg'%20preserveAspectRatio='xMidYMid'%3e%3cpath%20d='M177.381%20169.733c9.447-.978%2016.614-9.122%2016.288-18.896-.325-9.773-8.47-17.592-18.243-17.592h-.651c-10.1.326-17.918%208.796-17.592%2018.895.326%204.887%202.28%209.122%205.212%2012.054-11.076%2021.828-28.016%2037.791-53.426%2051.148-17.266%209.122-35.183%2012.38-53.1%2010.1-14.66-1.955-26.062-8.47-33.23-19.222-10.424-15.963-11.401-33.23-2.605-50.496%206.19-12.38%2015.962-21.502%2022.152-26.063-1.303-4.235-3.258-11.402-4.235-16.614-47.237%2034.207-42.35%2080.468-28.016%20102.295%2010.75%2016.29%2032.577%2026.389%2056.684%2026.389%206.515%200%2013.03-.652%2019.546-2.28%2041.699-8.145%2073.299-32.905%2091.216-69.718zm57.336-40.397c-24.759-28.995-61.245-44.958-102.944-44.958h-5.212c-2.932-5.864-9.122-9.774-15.963-9.774h-.652C99.848%2074.93%2092.03%2083.4%2092.355%2093.5c.326%209.773%208.47%2017.592%2018.243%2017.592h.651c7.167-.326%2013.357-4.887%2015.963-11.077h5.864c24.759%200%2048.214%207.167%2069.39%2021.176%2016.288%2010.751%2028.016%2024.76%2034.531%2041.7%205.538%2013.683%205.212%2027.04-.652%2038.443-9.121%2017.266-24.432%2026.714-44.63%2026.714-13.031%200-25.41-3.91-31.926-6.842-3.583%203.258-10.099%208.47-14.66%2011.729%2014.009%206.515%2028.343%2010.099%2042.025%2010.099%2031.274%200%2054.404-17.267%2063.2-34.533%209.447-18.896%208.795-51.474-15.637-79.165zM69.225%20175.27c.326%209.774%208.47%2017.592%2018.243%2017.592h.652c10.099-.325%2017.917-8.796%2017.591-18.895-.325-9.774-8.47-17.592-18.243-17.592h-.651c-.652%200-1.63%200-2.28.325-13.357-22.153-18.895-46.26-16.94-72.323%201.302-19.547%207.818-36.488%2019.22-50.497%209.447-12.054%2027.69-17.918%2040.07-18.243%2034.531-.652%2049.19%2042.351%2050.168%2059.618%204.235.977%2011.402%203.258%2016.289%204.887C189.434%2027.366%20156.857%200%20125.584%200c-29.32%200-56.359%2021.176-67.11%2052.451-14.985%2041.7-5.212%2081.771%2013.031%20113.372-1.628%202.28-2.606%205.864-2.28%209.448z'%20fill='%23764ABC'/%3e%3c/svg%3e`,iconWidth:800,iconHeight:800,showLabel:!0},{id:`styled`,name:`Styled Components`,icon:`/Software_Engineer_Portfolio/assets/styled_components-C4nijiMQ.webp`,iconWidth:128,iconHeight:128},{id:`supabase`,name:`Supabase`,icon:`/Software_Engineer_Portfolio/assets/supabase_wordmark_light-BslC5xdF.svg`,iconWidth:581,iconHeight:113},{id:`react-query`,name:`React Query`,icon:`data:image/webp;base64,UklGRnYMAABXRUJQVlA4IGoMAAAwNQCdASqgAGYAPmEukkYkIqGhJngLkIAMCWQA1XApULNH/1m7SVP5Xu3H3HfNn/EeoTzAPyN+znuDfuV6hf2M/YD3fv+B+t3vr9AD+sf3rrN/Qu/Wn03/3A+Ev9sP2u+BD+W/4T/16zL4T/sfaT/jvC/vzeN/an1cMc/UF+7egv8c+xP5n8x+Qv4gagX5F/IP8Z+X3BMgA/Nf6n/o/7j4vP9P6CfNV7gH6pf6X1k/zPgYUAv0l/xfuO+mL+e/73+K/yvpc+kP+7/lfgJ/mn9g/6nYb/c72b/23NXFwcuL6jxe0gv6cG4ZdISivJf7XhGH3rcenKgJBa1QcYKfF9V6uqoKnmQ/mgP15Ym26FvlgYvFhLardjYsyiwW6HRr6aqokXLKFQSu7ArxMdz2l8Zuf/qIdM5SSS7VlHH4050Y4w72J2AUtnTgYaas+F7bvf4IIXdG5IMCTmFO0ts050SR6GxeMmL2A87/9k9nUZTHVKyf2UiKSAKTXXtektVgVqTrEkG4eqhd85D2bXAHk+givfKQQS6pM9/xiLuuSYKywwgggiUVVejaKAjq2z2gbA8z4AD+/PQEksSBwWZ9gRI6qWv+DT/zyzaNum+n3UpGeX8XYUknfs8GNo4xrK/eTx8xmuK0oRHw0/In2MBBACjlApBlqOCmJBGQVkMsrfSOJDtNlJviSHWEa7cW4Db60GwVFFB1dTpv7yf+IlVP/YBOjvVNAwaGnMsYy9mPSa40pFMVn3tqNvhO04/hj0qSm7TkW2giGry6flG3Ih7V/m1fat7wAiBMGhIwmkFVyUIbfcg8EEjkNtK3UOA5LdiNcaoB2ygEdVAW/Hmpu7LOHb9Kh7pp/2n92/w22ccM6unSip6elfZ6TK9H/bp5kQRD3QQ9vR6ZOkgQAuNBWZ9qGbqWf0q35A0NNU4KSUe8Vj09Hx3M/I/KBE3FNQZz9IQtEnPdiDApZCNWZsHTysbQI6Wk+2wDCCFN1m2RK0f5Yip/mpYakjOwktDHaEeo7L/pPi8x48G8UhKHsGB6B5Ng4FCA9udChOo79hDr8UzLaWOIBZpRLLHiBHiUM8+SKGLVCJLii82Sm7rwionlYwdgy/4BvIm/pReA4wvIdKAJRgq/cfXIY9U62H5q74td4+VDpuE0VL9T65D/KJGuzEjO8W0/kQnQROIpBVL/kfGJvO5Iih/PT5hmGGYaK4DpWdFZwchIjARUpeL6BKY1RtCZEHKA5rg87VPM+sUJZx+kgNM15ggk1z9AEqVnPskUp+jg0ZYP69tpXwCCe62ITMUZS/iBHHtncyCTxmeczo1RDoMicV9CaT5bxd/c2bXD0UNwfJSXUW60veHTPZAkHSuCtnMSfq7lARYtguwaU3d7TUdaG89Ny14UqSzG+LH2rKc7liOZQvpNWlP7etCSllZpB62+WwyBBUTD+aN+35zcAT1znHbboSf1TMlweHLgzw3m49YCvy0cMesCdMIrVkLBSQ/wI7j8kqBTEYPdYfOhnrDhMKuNFhd9KARDeOciNY9+Jrwd363eJ+mpNEAun4uT7/10t5C/9ihXd1GABOiwYqxi+zRpxC4QrIP1j1oHAb85VhEiuBC6qv2lyWsqcjtVv0dLvFVNA/elkti2FAiF6Qa/d7zcXw2ylRnaNeC8XaOXZ0KLjzqeX3cVxIXjjjqXuVzJp8YycOww7IyRfJp6NayLLS7eih+SZLJKE8zeqCrHOFx/Kx+Hx3c3jNb7GK0Dauvpc5++PjEksIrFE6lkbtFCNQzpyCbTgg82SpnxPvmi6GVY9rP3gj4e6aQkKffvJK2DxX8oDnmIAoT3U4AfTuVcW+ggFZkgft1q2z+C8nSST7qZgi0wc7MrSgDrWcKUTbRbA+CJCZanZ85H6uEc1DdKaZA0f/ghFvBUAwRSk/PzPSX65Et8W2vptCGE561vsA47hBOsOVe0seIF4MdqzExXuEM5mf0iy/ZDVXiXRrmlhkqIeAGSoaO7eIpP/EE5F8P4Kg+GHITDiZYWcolRNfa11Uo29femrtJWZ15ZVfA2xuo+XVtiCDwF65HLIHHF0LB3sUe5070zalSRbwfu/pO3wNKf8Nn7ZgOUlDZEqg/ClwXpNLlb49jtTCpjH7kcjUFtOiTSZHZIxT53ZYLQ/1VKOKNyJxF4iwaDkeR7+cL7rRpDzTPgfyL8UnI4LvpZc5R9UEZD8OVyNgxANQ7Gp6BPRUFeWH16evTyDUr+6uAz/hkq1vPlzyZDVJ7LgoyJB8RsBmKpkC0LI9C97cfOT2FUzgsic5DmN8wzZeMYrsQKeXm9jZiz1RTfJxTG9ymNZYbC28lPGRRNzQ8B+zyqc8XJRuD8FUpDGif4jFCTwNNvHWPqT9/m422XIGi4jQ36qHPN8q5o01zjHJyE3kKk3DsS5xlje2rtxkRhaFfG0aPpbo6pn1+Y6M/hywnSmG6cPGnoC7jdUZ1OnSztdQlgXLrpfixrygVl3cDVX5tFn5OchF8yMRcOF7P1UTmq8Jh//9Maj7lhVLKf80ApuILaHylUeZji9fTITpiuSIp2PPwoXluWRaTNm4se+8teuEsODpdjPs0BJQOiQyL7/8xa3yJNIUFrDn8R6FdNUPNhAUv5JmTgbS7wTSRzr4Fu0cQd+z3GBfNmA1KMdVdtnlQjlWe1kdfM8K1TPq9OiduHBzaaWpDZK13X38uRhrAm6z7gvNXgvgf97/P93V/e+e0Xteom4aXDi2fkIS9rJB3ffBx54MKi8nUcyPWlPTFzKcLkOeX0JU8iZQ+RLpACaekN9gGL8P+7bDeV8u3Az0EZFvmwzmEKmCpCOiaKLTLU6NS0xt9JRmJ3v9FhkSyvdpODeffhiN2x9Uy1H7e6p+iI/nfRcioEMGh/FKC+kwk+4nv+wVMWDV59RD4PN2sIiT3iRFUt5VEdLv+wSFJgxO+teEmKFyqjLzTbOO2G76gXYyC03f5DKhlxx10a+S+m6Ww475iVQY32PA+doJumKcRbfPmv6y1GlqRZz4qWQBCtW4g2J8qb+aUlD9/DgLLj7pcded/Ti+cS/AzQ89zGRsLfSF3Q0LWXyf73L4ils34e4x/DKFsnZOBWOS6NfSdUyoGTxqrVYFzXnYOQeA+NUwhe3xIALYSyHLMV3ztKbZZDWu5ZceA3AA+oZwaqSTupUU9TfOcVR8GTe41AiM3E6vP5extbv0+ReM3AKRSTQK41PWcRC+O9vDjyBYkwKAoweRS9qea3oIK9c73E9PxXHi3Hr0zsBQuEw0FYRgDx/xLIqsbrDeqQL1SPdnpk7U05gVG3TLSyxnz+05/5ZzdWZ4KGELYqscPyRUjFizG41yPSFYjlk1l3loTFQl320MMJP405cj5EasFUp/xmwVfowva0ywNv962JSpcgRKCtUzK+YJcE/LSglrRfmBv7y9x1ULj6GRgSO9JjbyKoPne2eA20nsJRU9/R13zisKDJxui+x4zCYLdA5yIeCvk+eN8FIM6XBUfAiJoKldBG2ZwIlJlLYatehvEmjmWmGuKUoV4NKzTaoRZVM3x+NPwMYkYxFTpFht+JxfUgaiL7L5/qYu6+kQqOD2XM/HO+QHbzBYyZhaV39L/ZdvesMPODfJvYMOD5VEOrM7devsKJO4PEr/8oNfh19GGo7VmLbhSSQ9HSRBeI4etzIlx0/JMRN5Zd6Kv3yrYCZEnJwN4gRN+iV3u5yZnFbCWYEM8GSF3w2OGPvA28k8F34vdwFSLS5ntjYtHo4BybT9Jv4we5LnfqMHLYnGi9WTFdWpf3Knqedybx0rfbTW4MzBKoC2ubfVNYgg3VRClvUIQw7TYOevzEmXGdfcONzxXJKj8LIVu9ViJnuMq2gJKZQc4n3ptNuT0uJ2VzKgFWlnVgv/E2pfFE1zV4m0NJAQL2KcZFS+nilZM7XIc0aivOrcs4E6eDEd7AnoNvLtwpfJAwcj8mZ1diuiqHjc3yygE0gMwq9W88mrF895a/sHd1rBFjJZJT+TS4dAOsvW4oincu2cJWR8OiNyHq2IheaQWmC2lBJ+tjoUYj/9tfbXCnH7+tY+XTBwZkxoS14PQnsB+HcO/6P22r6UzZQmgtvDPKuT2tkf4Dw4D51CKfbQocBz1DChih8W1da865Lemxq0RQiMqj/fbyKPlwaQbOGdhdVBaIM1L9Xcos5BnzhjcLuKj3uKYiJhnCbiIj5EBLX8nrgQYeGzEbp/AcdZpchF5mgASvRsIAAAAA`,iconWidth:160,iconHeight:102},{id:`vercel`,name:`Vercel`,icon:`data:image/webp;base64,UklGRkIFAABXRUJQVlA4IDYFAAAwHQCdASqgAFkAPmEuk0ckIqGhJFQKwIAMCWkAFeUdgf+T8LfA95G9g9Aj59Povyg/Kr4r/wHgDtU/4P8suCvAB9RP91/WuQDvN/1L/g8ZhH36qX8b/2v8/+Wntc+jf+n/iPgF/ln9c/6X909qr1r/sr7Hn7FFB6JD0SHcwZqoWPbFkKFl1iF82dstrJGd7FnIQyoXsABbBADYK+XxpIjl4eKsGdffnGzWy1PRn35FAxsDW+UkKtMFKkmNm/+1hbIYQ04Bt/yv8MLrBJetXoUzib+zq2VkQQMOMP21+nozHqPkmzwMM6WTYiyhr1N3qbvSgAD+/PQACDFOGtQJsKP5t9Lc6PcnvQQRrdeIC0ehgPi7u+0f4UEj/gyr2fK9x/n2egrzUp5JtUW9Ct3nDRMgjvWc5154mJEi53ptNdyyai1piiLElDHhCSOraiHJhfHD/kKyJK10JKdn0QuSV3fdUnpPkR2szJaMw2cJr6QJDhl/Tk9NjObWJvUuzWEHPYJEEt+5eyQeG9TWueUuYR+mnlaS4ZPUIbxPbYsxDJsz6ME0u0zDPMf3FxrXNflHGKCdMvAwahx7coL+EaGn5OrEGevrRcN9wS6pB/kgmUZR6duSWVSV6mv+TNngnFcXHrGyaPc8KkbKYibMay4DAah9rFJUYrCBZmiKL35f34nnXZkvQUUQlsgFd08be3wvkTk1rFIR97tgekUygAds9JWzBmAe6VN9UFujdHUWmmTITRI+J5WsnlxcXD88OL/fEfePN/4Y5FaqMCZo5lnGtr5KGeenEMyrMRshMf3L+icK/WTa3+lmYAyfTTCjDh+tXwTjOyLKKoMaE/6sjSMFvwV7vlbdbGB/YdJadNes6XZxcc/OFQ8cqb9h8waug3rQoeLkeLjHXb7HTjlRPDT/3rNHnCdJSj2s34BOeVf2gLvDMX84ffmQU20xCcxvlf8NUfi56Znvte4NZflCJkX1fTh2qleslZlGb3+NyrqwaB/11kgl+skab+1lWtxRcZ3JUhxFopL+bZyBjsaK9HPdl7Hxqe5nUrk363Qz9mxh18KAUVD+pKP9L0qSMrdZwhFca+q/Ue1nFBiMYIPy+4f78CO4w/hk1XXB7v4WfJLcK5rfS0H0MDnhg+JMPRtFxXT05yQ8C6hvr18sKCCupQf6xEZxOHvgzXrSFkARtDv7iOXIxL0CCzxlS0lTNOska49QLDb+Tge5G2CFJTPtINzQTAGEvLM9Gv4rbMA6AYnFgsTzgIp9ANDZzSOV2darZBq88gXPTkjN9LT8Ba2ILa2WCyX++F4Ob5KZUqiXrjw4CjOvcsPzwJUXI4XgCNRi449X4xhsyAVIDP/J64gOxok8aPIAGO0Hm35asfCYSwlf8yG980U6dfgYx/odbVGtkQMD92tlroedWb/U78qqPxw8S8hiRV2PSX0jA//EfHrT/0uSVJS+O2LITozmiMCKPtGNWY7KiIsPPALNgpq20PMx67J1kWnZWkRqVHacF/oeX5w6LJx2V1PN7CCkDtslKMymS7VpLzCCA6DJvaI2ukTc/1DLbWoCPQK2nMtdKFMr22vrJkL8z+XOtswm67y01GJI+2WGiqLy+E9EoXQZo6tQOFuvfPlk8IUwYgWeivP0TqFNU1zw+IS4UiRxlUTwkaZyw252nn/toBUhxz27qklqOz9eIHRH+T8nCpw+pMhPjLBxEF1iuReoRYA0fvQnJ9PR1jxhCLNKuNkvK31lNPuY7WnvJFL3QF9Q67D/odaSz7jcYwAAAAAAAA==`,iconWidth:160,iconHeight:89}],sg=[A.jsx(T,{},`brain`),A.jsx(se,{"aria-hidden":`true`},`stripe`),A.jsx(i,{},`robot`),A.jsx(tt,{"aria-hidden":`true`},`framer`),A.jsx(h,{},`sitemap`)],cg=[A.jsx(ae,{},`bolt`),A.jsx(re,{},`expand`),A.jsx(at,{},`laptop`),A.jsx(it,{},`brush`)],lg={hidden:{opacity:0,y:40},visible:{opacity:1,y:0,transition:{duration:.6,ease:`easeOut`,staggerChildren:.08}}},ug={hidden:{opacity:0,y:20},visible:{opacity:1,y:0,transition:{duration:.5}}},dg=()=>{let{home:e}=M(),t=e.toolsShowcase;return A.jsxs(rh,{initial:`hidden`,whileInView:`visible`,viewport:{once:!0,amount:.2},$variants:lg,children:[A.jsxs(ih,{children:[A.jsx(ag,{children:A.jsx(nh,{technologies:og,centerIcon:lf,centerIconWidth:160,centerIconHeight:97,centerLabel:`Next.js`})}),A.jsxs(ah,{children:[A.jsxs(oh,{children:[A.jsx(D,{}),e.skillsetHeader]}),A.jsxs(sh,{children:[A.jsx(ch,{children:t.titlePlain}),` `,A.jsx(lh,{"data-text":t.titleAccent,children:t.titleAccent})]}),A.jsx(uh,{children:t.description}),A.jsx(dh,{children:t.features.map((e,t)=>A.jsxs(eg,{$variants:ug,transition:{type:`spring`,stiffness:300},children:[A.jsx(tg,{children:cg[t]}),A.jsxs(ng,{children:[A.jsx(rg,{children:e.title}),A.jsx(ig,{children:e.subtitle})]})]},t))})]})]}),A.jsxs(uf,{$variants:ug,children:[A.jsxs(df,{children:[A.jsxs(ep,{children:[A.jsx(le,{}),e.learnNextHeader]}),A.jsx(tp,{children:t.exploreParagraph})]}),A.jsxs(np,{role:`region`,"aria-label":t.exploreAriaLabel,tabIndex:0,children:[t.exploreItems.map((e,t)=>A.jsxs(rp,{initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:.1+t*.05},whileHover:{scale:1.02},children:[A.jsxs(ip,{children:[sg[t],e.name]}),A.jsx(ap,{children:e.description})]},e.name)),A.jsxs(op,{initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:.1+t.exploreItems.length*.05},children:[A.jsxs(sp,{children:[A.jsx(le,{}),t.moreTitle]}),A.jsx(cp,{children:t.moreSubtitle})]})]})]})]})},e_=`/Software_Engineer_Portfolio/profile_image.webp`,t_=`/Software_Engineer_Portfolio/light_theme_profile.webp`,n_=({id:e})=>{let{home:t}=M(),{language:r}=j(),{isDark:i}=on(),a=H[r][2],o=n(),s=I(`(max-width: ${R.breakpoint.md})`),c=I(`(pointer: coarse)`),l=navigator.userAgentData?.mobile??c?t.cvPdfUrl:t.cvUrl,u=s&&a.offsetMobile!=null?a.offsetMobile:a.offset;return A.jsxs(ad,{id:e,children:[A.jsxs(od,{children:[A.jsxs(sd,{children:[A.jsxs(uu,{children:[A.jsx(D,{}),t.welcomeLabel]}),A.jsxs(du,{children:[t.contentHeaderPlain,` `,A.jsx(ed,{"data-text":t.contentHeaderAccent,children:t.contentHeaderAccent})]}),A.jsx(td,{children:t.contentHeaderTechStack}),A.jsx(nd,{children:t.headerParagraph}),A.jsxs(rd,{children:[A.jsxs(lu,{to:a.slug,href:`#${a.slug}`,smooth:!o,offset:u,duration:700,children:[t.viewMyWork,A.jsx(w,{})]}),A.jsxs(Z,{$variant:`outline`,href:l,target:`_blank`,rel:`noopener noreferrer`,children:[t.viewCV,A.jsx(te,{})]})]})]}),A.jsxs(cd,{children:[A.jsx(ld,{ref:e=>e?.setAttribute(`fetchpriority`,`high`),src:i?e_:t_,alt:t.portraitAlt,width:640,height:640}),A.jsx(cf,{})]})]}),A.jsx(dg,{})]})},r_=1200,Q=[{title:{English:`🎵 WTM AI Music Generation Website`,Polish:`🎵 WTM AI Music Generation - Strona Generowania Muzyki AI`,Spanish:`🎵 WTM AI Music Generation - Sitio Web de Generación de Música con IA`},description:{English:`<p>WTM is a production-grade SaaS platform for generating and managing AI-generated music, built with Next.js 16, React 19, and TypeScript on managed cloud infrastructure.</p>
              <p>Users queue generation jobs, monitor progress in real time, and manage their track library through a full-stack architecture designed for production workloads.</p>
              <ul>
                <li><strong>Async generation pipeline</strong> — BullMQ + Redis workers for long-running AI jobs</li>
                <li><strong>Full-stack</strong> — Next.js App Router, React Server Components, Server Actions</li>
                <li><strong>Auth & security</strong> — NextAuth, protected routes, Zod validation, access control</li>
                <li><strong>Data</strong> — Supabase/PostgreSQL for users, metadata, and storage</li>
                <li><strong>Observability</strong> — Sentry monitoring + Pino structured logging</li>
              </ul>`,Polish:`<p>WTM to platforma SaaS klasy produkcyjnej do generowania muzyki AI i zarządzania nią, zbudowana w Next.js 16, React 19 i TypeScript na zarządzanej infrastrukturze chmurowej.</p>
             <p>Użytkownicy kolejkują zadania generowania, śledzą postęp w czasie rzeczywistym i zarządzają biblioteką utworów w architekturze full-stack zaprojektowanej pod realne obciążenia produkcyjne.</p>
             <ul>
               <li><strong>Asynchroniczny pipeline generowania</strong> — workery BullMQ + Redis do długotrwałych zadań AI</li>
               <li><strong>Full-stack</strong> — Next.js App Router, React Server Components, Server Actions</li>
               <li><strong>Uwierzytelnianie i bezpieczeństwo</strong> — NextAuth, chronione trasy, walidacja Zod, kontrola dostępu</li>
               <li><strong>Dane</strong> — Supabase/PostgreSQL dla użytkowników, metadanych i plików</li>
               <li><strong>Obserwowalność</strong> — monitoring Sentry + logi strukturalne Pino</li>
             </ul>`,Spanish:`<p>WTM es una plataforma SaaS de nivel producción para generar y gestionar música con IA, construida con Next.js 16, React 19 y TypeScript sobre infraestructura cloud gestionada.</p>
              <p>Los usuarios encolan trabajos de generación, monitorizan el progreso en tiempo real y gestionan su biblioteca de pistas a través de una arquitectura full-stack diseñada para cargas de producción.</p>
              <ul>
                <li><strong>Pipeline de generación asíncrono</strong> — workers BullMQ + Redis para trabajos de IA de larga duración</li>
                <li><strong>Full-stack</strong> — Next.js App Router, React Server Components, Server Actions</li>
                <li><strong>Autenticación y seguridad</strong> — NextAuth, rutas protegidas, validación con Zod, control de acceso</li>
                <li><strong>Datos</strong> — Supabase/PostgreSQL para usuarios, metadatos y almacenamiento</li>
                <li><strong>Observabilidad</strong> — monitorización con Sentry + logs estructurados con Pino</li>
              </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/wtm_music_project-XJslUYwY.webp`,technologies:[`Next.js`,`TypeScript`,`Supabase`,`PostgreSQL`,`BullMQ`,`Redis`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},variant:`comingSoon`},{title:{English:`🏡 The Paradise Lodge - Luxury Cabin Booking Website`,Polish:`🏡 The Paradise Lodge - Luksusowa Strona Rezerwacji Domków`,Spanish:`🏡 The Paradise Lodge - Sitio Web de Reservas de Cabañas de Lujo`},description:{English:`<p>Cabin booking platform built with Next.js App Router and Supabase. Users browse cabins, check real-time availability, and create and manage reservations through authenticated accounts.</p>
                <ul>
                  <li><strong>Full-stack</strong> — Next.js App Router and React Server Components</li>
                  <li><strong>Authentication</strong> — NextAuth: sign-in, protected routes, per-user bookings</li>
                  <li><strong>Data</strong> — Supabase/PostgreSQL for cabins, users, and reservations + image storage</li>
                  <li><strong>Booking system</strong> — availability checking, reservation creation, guest management</li>
                  <li><strong>UI</strong> — Tailwind CSS, desktop-optimised booking experience</li>
                </ul>`,Polish:`<p>Platforma rezerwacji domków zbudowana z Next.js App Router i Supabase. Użytkownicy przeglądają domki, sprawdzają dostępność w czasie rzeczywistym oraz tworzą i zarządzają rezerwacjami przez uwierzytelnione konta.</p>
               <ul>
                 <li><strong>Full-stack</strong> — Next.js App Router i React Server Components</li>
                 <li><strong>Uwierzytelnianie</strong> — NextAuth: logowanie, chronione trasy, rezerwacje per użytkownik</li>
                 <li><strong>Dane</strong> — Supabase/PostgreSQL dla domków, użytkowników i rezerwacji + przechowywanie zdjęć</li>
                 <li><strong>System rezerwacji</strong> — sprawdzanie dostępności, tworzenie rezerwacji, zarządzanie gośćmi</li>
                 <li><strong>Interfejs</strong> — Tailwind CSS, zoptymalizowany pod desktop</li>
               </ul>`,Spanish:`<p>Plataforma de reservas de cabañas construida con Next.js App Router y Supabase. Los usuarios exploran cabañas, verifican disponibilidad en tiempo real y crean y gestionan reservas mediante cuentas autenticadas.</p>
                <ul>
                  <li><strong>Full-stack</strong> — Next.js App Router y React Server Components</li>
                  <li><strong>Autenticación</strong> — NextAuth: inicio de sesión, rutas protegidas, reservas por usuario</li>
                  <li><strong>Datos</strong> — Supabase/PostgreSQL para cabañas, usuarios y reservas + almacenamiento de imágenes</li>
                  <li><strong>Sistema de reservas</strong> — verificación de disponibilidad, creación de reservas, gestión de huéspedes</li>
                  <li><strong>Interfaz</strong> — Tailwind CSS, experiencia optimizada para escritorio</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/paradise_lodge_project-C131wpfx.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/paradise_lodge_modal-2n84hDqP.webp`,modalImageWidth:1920,modalImageHeight:942,technologies:[`Next.js`,`React`,`JavaScript`,`Supabase`,`NextAuth`,`Tailwind CSS`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://paradise-lodge-web.vercel.app`,GitHubRepoURL:`https://github.com/BoosterTech/ParadiseLodge-website.git`},{title:{English:`🎥 Movies Browser`,Polish:`🎥 Przeglądarka Filmów `,Spanish:`🎥 Navegador de Películas `},description:{English:`<p>Movie discovery app built with React, Redux, and React Router on the TMDb API — browse films, actors, and crew with detailed views. Final team project of the YouCode Front-End program: three developers, four weeks, professional Git workflow.</p>
                <ul>
                  <li><strong>Architecture</strong> — reusable React components, Redux state for movies, actors, and UI</li>
                  <li><strong>Data</strong> — TMDb REST API via Axios for movies, cast, and crew details</li>
                  <li><strong>Routing</strong> — React Router navigation between list and detail views</li>
                  <li><strong>Team workflow</strong> — feature branches, pull requests, code reviews, shared task planning</li>
                  <li><strong>UI</strong> — styled-components implementing a professional design, desktop and mobile</li>
                </ul>`,Polish:`<p>Aplikacja do odkrywania filmów zbudowana z React, Redux i React Router na API TMDb — przeglądanie filmów, aktorów i ekipy ze szczegółowymi widokami. Końcowy projekt zespołowy programu YouCode Front-End: trzech programistów, cztery tygodnie, profesjonalny workflow Git.</p>
               <ul>
                 <li><strong>Architektura</strong> — komponenty React wielokrotnego użytku, stan Redux dla filmów, aktorów i UI</li>
                 <li><strong>Dane</strong> — integracja REST API TMDb przez Axios dla filmów, obsady i ekipy</li>
                 <li><strong>Routing</strong> — nawigacja React Router między widokami list i szczegółów</li>
                 <li><strong>Praca zespołowa</strong> — feature branches, pull requesty, code review, wspólne planowanie zadań</li>
                 <li><strong>Interfejs</strong> — styled-components według profesjonalnego projektu graficznego, desktop i mobile</li>
               </ul>`,Spanish:`<p>Aplicación de descubrimiento de películas construida con React, Redux y React Router sobre la API de TMDb — explora películas, actores y equipo con vistas detalladas. Proyecto final en equipo del programa YouCode Front-End: tres desarrolladores, cuatro semanas, flujo de trabajo Git profesional.</p>
                <ul>
                  <li><strong>Arquitectura</strong> — componentes React reutilizables, estado Redux para películas, actores y UI</li>
                  <li><strong>Datos</strong> — integración de la API REST de TMDb vía Axios para películas, reparto y equipo</li>
                  <li><strong>Routing</strong> — navegación React Router entre vistas de lista y detalle</li>
                  <li><strong>Trabajo en equipo</strong> — feature branches, pull requests, code reviews, planificación compartida</li>
                  <li><strong>Interfaz</strong> — styled-components implementando un diseño profesional, desktop y móvil</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/movie_browser_project-CGZjbfhE.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/movie_browser_modal-Bee53_px.webp`,modalImageWidth:1766,modalImageHeight:912,technologies:[`React`,`Redux`,`React Router`,`Axios`,`Styled Components`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/MovieBrowser/#/movies`,GitHubRepoURL:`https://github.com/BoosterTech/MovieBrowser.git`},{title:{English:`📝Tasks List`,Polish:`📝Lista Zadań`,Spanish:`📝Lista de Tareas`},description:{English:`<p>Task manager built with React, Redux Toolkit, and Redux-Saga — create, complete, hide, and remove tasks with detail views and localStorage persistence.</p>
                <ul>
                  <li><strong>State</strong> — Redux Toolkit store with Redux-Saga handling asynchronous workflows</li>
                  <li><strong>Tasks</strong> — create, toggle, hide completed, remove, and per-task detail pages</li>
                  <li><strong>Routing</strong> — React Router navigation between list and detail views</li>
                  <li><strong>UI</strong> — styled-components, responsive desktop and mobile layouts</li>
                </ul>`,Polish:`<p>Aplikacja do zarządzania zadaniami zbudowana z React, Redux Toolkit i Redux-Saga — tworzenie, ukończanie, ukrywanie i usuwanie zadań z widokami szczegółów i zapisem w localStorage.</p>
               <ul>
                 <li><strong>Stan</strong> — store Redux Toolkit z Redux-Saga obsługującą operacje asynchroniczne</li>
                 <li><strong>Zadania</strong> — tworzenie, oznaczanie, ukrywanie ukończonych, usuwanie i strony szczegółów</li>
                 <li><strong>Routing</strong> — nawigacja React Router między listą a widokami szczegółów</li>
                 <li><strong>Interfejs</strong> — styled-components, responsywne układy desktop i mobile</li>
               </ul>`,Spanish:`<p>Gestor de tareas construido con React, Redux Toolkit y Redux-Saga — crea, completa, oculta y elimina tareas con vistas de detalle y persistencia en localStorage.</p>
                <ul>
                  <li><strong>Estado</strong> — store de Redux Toolkit con Redux-Saga para los flujos asíncronos</li>
                  <li><strong>Tareas</strong> — crear, marcar, ocultar completadas, eliminar y páginas de detalle</li>
                  <li><strong>Routing</strong> — navegación React Router entre la lista y las vistas de detalle</li>
                  <li><strong>Interfaz</strong> — styled-components, diseños responsivos para escritorio y móvil</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/tasks_list_project-BNjI0CDq.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/tasks_list_modal-CdLpKg1H.webp`,modalImageWidth:1920,modalImageHeight:945,technologies:[`React`,`Redux Toolkit`,`Redux-Saga`,`React Router`,`Styled Components`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/To-Do-List-Redux-Saga-Module-14/#/todo-list-module-14/tasks`,GitHubRepoURL:`https://github.com/BoosterTech/To-Do-List-Redux-Saga-Module-14.git`},{title:{English:`💱Currency Converter`,Polish:`💱Kalkulator Walut`,Spanish:`💱Conversor de Divisas`},description:{English:`<p>Currency converter built with React and styled-components, powered by live exchange rates from the European Central Bank API.</p>
                <ul>
                  <li><strong>Data</strong> — async fetching of ECB rates via Axios, loading and error states handled</li>
                  <li><strong>Logic</strong> — conversion math across a wide currency set, driven by controlled inputs</li>
                  <li><strong>UI</strong> — styled-components, clean responsive layout</li>
                </ul>`,Polish:`<p>Kalkulator walut zbudowany z React i styled-components, oparty na aktualnych kursach z API Europejskiego Banku Centralnego.</p>
               <ul>
                 <li><strong>Dane</strong> — asynchroniczne pobieranie kursów EBC przez Axios, z obsługą stanów ładowania i błędów</li>
                 <li><strong>Logika</strong> — przeliczanie walut z szerokiego zestawu, sterowane kontrolowanymi polami</li>
                 <li><strong>Interfejs</strong> — styled-components, czysty responsywny układ</li>
               </ul>`,Spanish:`<p>Conversor de divisas construido con React y styled-components, alimentado por tipos de cambio en vivo de la API del Banco Central Europeo.</p>
                <ul>
                  <li><strong>Datos</strong> — obtención asíncrona de tipos del BCE vía Axios, con estados de carga y error</li>
                  <li><strong>Lógica</strong> — cálculo de conversiones sobre un amplio conjunto de divisas, con inputs controlados</li>
                  <li><strong>Interfaz</strong> — styled-components, diseño limpio y responsivo</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/currency_converter_project-CC8FueQ4.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/currency_converter_modal-yiQhlxS4.webp`,modalImageWidth:1920,modalImageHeight:942,technologies:[`React`,`Axios`,`Styled Components`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/Currency-Converter/`,GitHubRepoURL:`https://github.com/BoosterTech/Currency-Converter.git`},{title:{English:`❓React Quiz App`,Polish:`❓React Quiz App`,Spanish:`❓React Quiz App`},description:{English:`<p>Interactive React quiz — 30 questions on components, hooks, and state, tracking progress and scoring each run.</p>
                <ul>
                  <li><strong>State</strong> — useReducer state machine driving quiz phases, answers, and score</li>
                  <li><strong>UI</strong> — styled-components, conditional rendering per quiz phase</li>
                  <li><strong>Fundamentals</strong> — functional components, hooks, derived state</li>
                </ul>`,Polish:`<p>Interaktywny quiz o React — 30 pytań o komponenty, hooki i stan, ze śledzeniem postępu i punktacją każdej rozgrywki.</p>
               <ul>
                 <li><strong>Stan</strong> — maszyna stanów na useReducer sterująca fazami quizu, odpowiedziami i wynikiem</li>
                 <li><strong>Interfejs</strong> — styled-components, renderowanie warunkowe dla każdej fazy</li>
                 <li><strong>Podstawy</strong> — komponenty funkcyjne, hooki, stan pochodny</li>
               </ul>`,Spanish:`<p>Quiz interactivo de React — 30 preguntas sobre componentes, hooks y estado, con seguimiento del progreso y puntuación de cada intento.</p>
                <ul>
                  <li><strong>Estado</strong> — máquina de estados con useReducer que controla las fases del quiz, las respuestas y la puntuación</li>
                  <li><strong>Interfaz</strong> — styled-components, renderizado condicional por fase del quiz</li>
                  <li><strong>Fundamentos</strong> — componentes funcionales, hooks, estado derivado</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/react_quiz_project-BfR_y_IQ.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/react_quiz_modal-BfWySBAT.webp`,modalImageWidth:656,modalImageHeight:545,technologies:[`React`,`useReducer`,`Styled Components`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/react-quiz/`,GitHubRepoURL:`https://github.com/BoosterTech/react-quiz.git`},{title:{English:`⚛️Plasma Library`,Polish:`⚛️Biblioteka Plazma`,Spanish:`⚛️Biblioteca de Plasma`},description:{English:`<p>Informational site on plasma physics — my first web project, built with plain HTML, CSS, and JavaScript and preserved as originally written.</p>
                <ul>
                  <li><strong>Foundations</strong> — semantic HTML structure, hand-written CSS, vanilla JS interactivity</li>
                  <li><strong>Responsive</strong> — fluid layout adapting across screen sizes</li>
                  <li><strong>Content</strong> — curated books and publications on plasma physics</li>
                </ul>`,Polish:`<p>Strona informacyjna o fizyce plazmy — mój pierwszy projekt webowy, zbudowany w czystym HTML, CSS i JavaScript i zachowany w oryginalnej postaci.</p>
               <ul>
                 <li><strong>Podstawy</strong> — semantyczna struktura HTML, ręcznie pisany CSS, interakcje w vanilla JS</li>
                 <li><strong>Responsywność</strong> — płynny układ dostosowujący się do różnych ekranów</li>
                 <li><strong>Treść</strong> — wyselekcjonowane książki i publikacje o fizyce plazmy</li>
               </ul>`,Spanish:`<p>Sitio informativo sobre física de plasmas — mi primer proyecto web, construido con HTML, CSS y JavaScript puros y conservado tal como fue escrito.</p>
                <ul>
                  <li><strong>Fundamentos</strong> — estructura HTML semántica, CSS escrito a mano, interactividad en JS vanilla</li>
                  <li><strong>Responsivo</strong> — diseño fluido que se adapta a distintas pantallas</li>
                  <li><strong>Contenido</strong> — libros y publicaciones seleccionados sobre física de plasmas</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/plasma_library_project-CCVuhmsX.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/plasma_library_modal-4f9uwF5D.webp`,modalImageWidth:1903,modalImageHeight:942,technologies:[`HTML`,`CSS`,`JavaScript`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/Plasma-Library/`,GitHubRepoURL:`https://github.com/BoosterTech/Plasma-Library.git`},{title:{English:`🍴Eat-n-split💶`,Polish:`🍴Eat-n-split💶`,Spanish:`🍴Eat-n-split💶`},description:{English:`<p>Bill-splitting app built with React and styled-components — add friends, enter expenses, and see what each person owes calculated live from shared state.</p>
                <ul>
                  <li><strong>State</strong> — controlled forms and lifted state driving per-person balances</li>
                  <li><strong>UI</strong> — styled-components for a consistent, responsive interface</li>
                  <li><strong>Fundamentals</strong> — props, component composition, conditional rendering</li>
                </ul>`,Polish:`<p>Aplikacja do dzielenia rachunków zbudowana z React i styled-components — dodawaj znajomych, wprowadzaj wydatki i zobacz na żywo, ile każda osoba ma do zapłacenia.</p>
               <ul>
                 <li><strong>Stan</strong> — kontrolowane formularze i współdzielony stan wyliczający salda poszczególnych osób</li>
                 <li><strong>Interfejs</strong> — styled-components zapewniające spójny, responsywny wygląd</li>
                 <li><strong>Podstawy</strong> — propsy, kompozycja komponentów, renderowanie warunkowe</li>
               </ul>`,Spanish:`<p>Aplicación para dividir cuentas construida con React y styled-components — agrega amigos, ingresa gastos y ve lo que debe cada persona calculado en vivo desde el estado compartido.</p>
                <ul>
                  <li><strong>Estado</strong> — formularios controlados y estado elevado que calcula los saldos por persona</li>
                  <li><strong>Interfaz</strong> — styled-components para una interfaz consistente y responsiva</li>
                  <li><strong>Fundamentos</strong> — props, composición de componentes, renderizado condicional</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/eat_n_split_project-BTopAJ3o.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/eat_n_split_modal-1iFhqEv6.webp`,modalImageWidth:906,modalImageHeight:371,technologies:[`React`,`Styled Components`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/eat-n-split/`,GitHubRepoURL:`https://github.com/BoosterTech/eat-n-split.git`},{title:{English:`🍕 Fast React Pizza Co. `,Polish:`🍕 Fast React Pizza Co.`,Spanish:`🍕 Fast React Pizza Co.`},description:{English:`<p>Pizza ordering app built with React, Redux Toolkit, and React Router — browse the API-loaded menu, build a cart, and place orders with priority pricing and order tracking.</p>
                <ul>
                  <li><strong>Routing &amp; data</strong> — React Router loaders and actions for menu fetching and order submission</li>
                  <li><strong>State</strong> — Redux Toolkit cart with derived totals and priority pricing</li>
                  <li><strong>UI</strong> — Tailwind CSS utility styling, responsive across screen sizes</li>
                  <li><strong>Tooling</strong> — Vite build, deployed to GitHub Pages</li>
                </ul>`,Polish:`<p>Aplikacja do zamawiania pizzy zbudowana z React, Redux Toolkit i React Router — przeglądaj menu ładowane z API, składaj koszyk i zamawiaj z ceną priorytetową oraz śledzeniem zamówień.</p>
               <ul>
                 <li><strong>Routing i dane</strong> — loadery i akcje React Router do pobierania menu i składania zamówień</li>
                 <li><strong>Stan</strong> — koszyk w Redux Toolkit z wyliczanymi sumami i ceną priorytetową</li>
                 <li><strong>Interfejs</strong> — stylowanie utility Tailwind CSS, responsywne na różnych ekranach</li>
                 <li><strong>Narzędzia</strong> — build Vite, wdrożenie na GitHub Pages</li>
               </ul>`,Spanish:`<p>Aplicación de pedidos de pizza construida con React, Redux Toolkit y React Router — explora el menú cargado desde la API, arma un carrito y realiza pedidos con precio prioritario y seguimiento.</p>
                <ul>
                  <li><strong>Routing y datos</strong> — loaders y actions de React Router para obtener el menú y enviar pedidos</li>
                  <li><strong>Estado</strong> — carrito en Redux Toolkit con totales derivados y precio prioritario</li>
                  <li><strong>Interfaz</strong> — estilos utility de Tailwind CSS, responsiva en distintas pantallas</li>
                  <li><strong>Herramientas</strong> — build con Vite, desplegada en GitHub Pages</li>
                </ul>`},imageURL:`/Software_Engineer_Portfolio/assets/fast_pizza_project--jCPUWBc.webp`,modalImageURL:`/Software_Engineer_Portfolio/assets/fast_pizza_co_modal-CBLbTRXB.webp`,modalImageWidth:573,modalImageHeight:847,technologies:[`React`,`Redux Toolkit`,`React Router`,`Tailwind CSS`],GitHubPagesURLTag:{English:`Go to the Website`,Polish:`Przejdź do Strony`,Spanish:`Ir al Sitio Web`},GitHubRepoURLTag:{English:`Go to the GitHub Repository`,Polish:`Przejdź do Repozytorium GitHub`,Spanish:`Ir al Repositorio de GitHub`},GitHubPagesURL:`https://boostertech.github.io/Fast-Pizza-Co/`,GitHubRepoURL:`https://github.com/BoosterTech/Fast-Pizza-Co.git`}],i_=g`
  0% {
    box-shadow: 0 0 0 0 rgba(var(--color-primary-rgb), 0.45);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(var(--color-primary-rgb), 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(var(--color-primary-rgb), 0);
  }
`,a_=g`
  0% {
    transform: translateX(-120%);
  }
  60%,
  100% {
    transform: translateX(280%);
  }
`,o_=o(c.div)`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid rgba(var(--color-primary-rgb), 0.35);
  background: rgba(var(--color-surface-rgb), 0.78);
  backdrop-filter: blur(8px);
  box-shadow: var(--shadow-lg);
  color: var(--color-text-primary);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  pointer-events: none;

  &::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-primary);
    animation: ${i_} 2.2s ease-out infinite;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 40%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(var(--color-primary-rgb), 0.18),
      transparent
    );
    animation: ${a_} 3s ease-in-out infinite;
  }

  ${({$inline:e})=>e?f`
          display: flex;
          width: fit-content;
          margin: 0 auto;
        `:f`
          position: absolute;
          bottom: var(--spacing-md);
          left: 50%;
          transform: translateX(-50%);
          z-index: var(--z-media);
        `}

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      animation: none;
    }

    &::after {
      display: none;
    }
  }
`,s_=o(c.div)`
  position: relative;
  flex: 0 0 var(--card-width);
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  background: var(--color-surface);
  transition:
    transform 0.45s ease,
    transform-origin 0.45s ease,
    opacity 0.45s ease,
    filter 0.45s ease,
    border-color 0.45s ease,
    box-shadow 0.45s ease;

  ${({$isActive:e,$position:t})=>e?f`
          z-index: var(--z-raised);
          border-color: var(--color-primary);
          box-shadow: 0 8px 24px rgba(var(--color-primary-rgb), 0.18);
        `:f`
          transform: perspective(1200px)
            ${t===`left`?`rotateY(-14deg)`:t===`right`?`rotateY(14deg)`:`scale(0.92)`}
            scale(0.88);
          transform-origin: ${t===`left`?`right center`:t===`right`?`left center`:`center`};
          opacity: 0.5;
          filter: brightness(0.72);
        `}

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    aspect-ratio: 16 / 9;
  }
`,c_=o.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: top center;
  display: block;
  pointer-events: none;
`,l_=o(c.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: flex-end;
  background: linear-gradient(180deg, transparent 0%, var(--color-surface) 40%);

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    display: none;
  }
`,u_=o.div`
  position: relative;
  z-index: var(--z-content);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-xs);
  width: 100%;
  padding: clamp(4px, 1.2cqw, var(--spacing-sm));
  background: transparent;
  container-type: inline-size;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    padding-bottom: var(--spacing-xs);
  }
`,d_=o.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  min-width: 0;
`,e1=o.div`
  position: relative;
  z-index: var(--z-content);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(4px, 1cqw, var(--spacing-sm));
  margin-left: auto;

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    display: none;
  }
`,t1=o(Z)`
  min-height: 0;
  height: clamp(22px, 4.5cqw, 34px);
  padding: clamp(0px, 0.5cqw, var(--spacing-xs))
    clamp(6px, 1.6cqw, var(--spacing-sm));
  font-size: clamp(0.65rem, 1.8cqw, 0.85rem);
  transition: all 0.3s ease;

  ${({$secondary:e})=>e?f`
          color: var(--color-text-primary);
          background: transparent;
          border: 1px solid rgba(var(--color-text-primary-rgb), 0.35);

          &:hover {
            background: rgba(var(--color-text-primary-rgb), 0.1);
            border-color: var(--color-text-primary);
          }
        `:f`
          color: var(--color-on-primary);
          background: var(--color-primary);
          border: 1px solid var(--color-primary);

          &:hover {
            color: var(--color-white);
            background: var(--color-primary-hover);
            border-color: var(--color-white);
          }
        `}

  svg {
    width: clamp(11px, 2cqw, 14px);
    height: clamp(11px, 2cqw, 14px);
  }
`,n1=o.button`
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  z-index: var(--z-float);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: rgba(var(--color-surface-rgb), 0.85);
  color: var(--color-text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background var(--transition-fast),
    color var(--transition-fast),
    border-color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
    border-color: var(--color-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,r1=({project:e,isActive:t,position:n,onClick:r,onExpand:i})=>{let{language:a}=j(),{projects:o}=M(),s=()=>{let t=e.modalImageURL||e.imageURL;t&&(new Image().src=t)};return A.jsxs(s_,{$isActive:t,$position:n,role:`group`,"aria-roledescription":`slide`,"aria-label":e.title[a],tabIndex:-1,onClick:t?e=>i(e.currentTarget):r,onMouseEnter:s,children:[A.jsx(c_,{src:e.imageURL,alt:o.screenshotAlt.replace(`{title}`,e.title[a]),width:r_,height:675,loading:`lazy`}),t&&e.variant!==`comingSoon`&&A.jsx(n1,{onFocus:s,onClick:e=>{e.stopPropagation(),i(e.currentTarget)},"aria-label":o.expandLabel.replace(`{title}`,e.title[a]),children:A.jsx(re,{})}),e.variant!==`comingSoon`&&A.jsx(l_,{initial:!1,animate:{y:t?0:`100%`},transition:{duration:.35,ease:[.4,0,.2,1]},children:A.jsx(u_,{children:A.jsx(d_,{children:A.jsxs(e1,{children:[t&&e.GitHubPagesURL&&A.jsxs(t1,{href:e.GitHubPagesURL,target:`_blank`,rel:`noopener noreferrer`,onClick:e=>e.stopPropagation(),children:[A.jsx(ne,{}),e.GitHubPagesURLTag?.[a]||o.liveDemoLabel]}),t&&e.GitHubRepoURL&&A.jsxs(t1,{$secondary:!0,href:e.GitHubRepoURL,target:`_blank`,rel:`noopener noreferrer`,onClick:e=>e.stopPropagation(),children:[A.jsx(rt,{}),e.GitHubRepoURLTag?.[a]||o.repoLabel]})]})})})}),e.variant===`comingSoon`&&A.jsx(o_,{children:o.comingSoonLabel})]})},i1=o.section`
  padding: var(--spacing-3xl) 0;
  margin: var(--spacing-md) 0;
  border-radius: var(--radius-xl);
  position: relative;
  overflow: hidden;

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    margin: var(--spacing-2xl) 0;
    padding: 10px var(--spacing-lg) var(--spacing-2xl) var(--spacing-lg);
  }
`,a1=o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-xl);
  animation: ${G} 0.8s ease-out;

  @media (max-width: ${({theme:e})=>e.breakpoint.xl}) {
    gap: var(--spacing-xs);
    margin-bottom: var(--spacing-lg);
  }
`,o1=o.h2`
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 800;
  margin: 0;
  color: var(--color-text-primary);
  line-height: 1.2;
  position: relative;
  padding-bottom: 0.3em;
  padding-left: 16px;
  /* The heading spells "Proȷects"/"Proȷekty" with U+0237 (dotless j) — an
     intentional brand glyph, not a typo. Its side bearings differ from j,
     so the per-language nudges below optically recenter the heading. */
  transform: ${({$lang:e})=>e===`English`?`translateX(0px)`:e===`Polish`?`translateX(6px)`:`none`};
  background: linear-gradient(
    135deg,
    var(--color-text-primary) 0%,
    var(--color-primary) 50%,
    var(--color-accent) 100%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  ${W}
  ${U}

  @media (max-width: ${({theme:e})=>e.breakpoint.xl}) {
    padding-left: 13px;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    /* Same ȷ compensation, smaller optical offset at mobile size. */
    transform: ${({$lang:e})=>e===`English`?`translateX(0px)`:e===`Polish`?`translateX(1px)`:`none`};
  }
`,s1=o(c.div)`
  width: 100%;
  touch-action: pan-y;
  will-change: transform;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-black-rgb), 1) 12%,
    rgba(var(--color-black-rgb), 1) 88%,
    transparent
  );
  mask-image: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-black-rgb), 1) 12%,
    rgba(var(--color-black-rgb), 1) 88%,
    transparent
  );

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    -webkit-mask-image: none;
    mask-image: none;
  }
`,c1=o.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  overflow: hidden;
  /* border-radius: var(--radius-xl); */
  /* border-right: 1px solid var(--color-white); */
`,l1=o.img`
  width: 70px;
  height: 70px;
  margin-bottom: calc(-4 * var(--spacing-sm));
  border-radius: 50%;
  border: 2px solid var(--color-primary);
  box-shadow: var(--shadow-lg);
  animation: ${ui} 3s ease-in-out infinite;
  transition: transform var(--transition-normal);

  &:hover {
    transform: scale(1.1);
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.xl}) {
    width: 70px;
    height: 70px;
    margin-bottom: calc(-3 * var(--spacing-sm));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,u1=o.div`
  --card-width: 70%;
  --card-gap: 2%;

  display: flex;
  align-items: center;
  gap: var(--card-gap);
  width: 100%;
  padding: var(--spacing-md) 0;
  transform: translateX(
    calc(
      -1 * var(--active-index) * (var(--card-width) + var(--card-gap)) +
        (100% - var(--card-width)) / 2
    )
  );
  transition: transform 0.5s ease;

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    --card-width: 80%;
    --card-gap: 3%;
  }
`,d1=o.button`
  position: absolute;
  top: 50%;
  ${({$left:e})=>e?`left: var(--spacing-md)`:`right: var(--spacing-md)`};
  transform: translateY(-50%);
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-hero-nav-bg);
  color: var(--color-white);
  backdrop-filter: blur(8px);
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-lg);

  &:hover {
    background: var(--color-primary);
    border-color: var(--color-primary);
  }

  svg {
    width: 22px;
    height: 22px;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    display: none;
  }
`,e0=o.div`
  display: flex;
  justify-content: center;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-xl);
`,t0=o.button`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  padding: 7px;
  background-clip: content-box;
  cursor: pointer;
  background: ${({$active:e})=>e?`var(--color-primary)`:`var(--color-border)`};
  transition: all var(--transition-fast);

  &:hover {
    background: ${({$active:e})=>e?`var(--color-primary)`:`var(--color-secondary)`};
  }
`,n0=`modulepreload`,r0=function(e){return`/Software_Engineer_Portfolio/`+e},i0={},$={},a0=function(e){return e.pathname.endsWith(`.css`)},o0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},s0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=r0(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=a0(i);return o0(i0,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?$[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:n0,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete $[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?($[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},c0=O.lazy(()=>s0(()=>import(`./ProjectModal-BhY9sjTW.js`),__vite__mapDeps([0,1,2]))),l0=({id:e})=>{let{projects:t}=M(),{language:n}=j(),[r,i]=O.useState(1),[a,o]=O.useState(null),c=a===null?null:Q[a],l=O.useRef(!1),u=O.useRef(null),d=O.useRef(null);O.useEffect(()=>{if(navigator.connection?.saveData)return;let e=d.current;if(!e||typeof IntersectionObserver>`u`)return;let t=()=>{s0(()=>import(`./ProjectModal-BhY9sjTW.js`),__vite__mapDeps([0,1,2])),Q.forEach(e=>{e.modalImageURL&&(new Image().src=e.modalImageURL)})},n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n.disconnect(),`requestIdleCallback`in window?requestIdleCallback(t):t())},{rootMargin:`600px 0px`});return n.observe(e),()=>n.disconnect()},[]);let f=e=>i(e),p=()=>i(e=>Math.max(0,e-1)),m=()=>i(e=>Math.min(Q.length-1,e+1));return A.jsxs(i1,{id:e,ref:d,children:[A.jsxs(a1,{children:[A.jsx(`a`,{href:`https://github.com/BoosterTech`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":t.githubProfileLabel,children:A.jsx(l1,{src:sc,alt:``})}),A.jsx(o1,{$lang:n,"data-text":t.header,"aria-label":H[n][2].name,children:t.header})]}),A.jsxs(c1,{role:`region`,"aria-label":t.regionLabel,onKeyDown:e=>{a===null&&(e.key===`ArrowLeft`&&r>0?(e.preventDefault(),p()):e.key===`ArrowRight`&&r<Q.length-1&&(e.preventDefault(),m()))},children:[r>0&&A.jsx(d1,{$left:!0,onClick:p,"aria-label":t.previousLabel,children:A.jsx(ie,{})}),A.jsx(s1,{drag:`x`,dragDirectionLock:!0,dragConstraints:{left:0,right:0},dragElastic:.15,dragMomentum:!1,onDrag:(e,t)=>{Math.abs(t.offset.x)>8&&(l.current=!0)},onDragEnd:(e,t)=>{let{offset:n,velocity:r}=t;Math.abs(n.x)>Math.abs(n.y)&&(n.x<-60||r.x<-400?m():(n.x>60||r.x>400)&&p()),setTimeout(()=>{l.current=!1},150)},children:A.jsx(u1,{style:{"--active-index":r},children:Q.map((e,t)=>A.jsx(r1,{project:e,isActive:t===r,position:t===r?`center`:t<r?`left`:`right`,onClick:()=>{l.current||f(t)},onExpand:e=>{l.current||(u.current=e,o(t))}},e.title.English))})}),r<Q.length-1&&A.jsx(d1,{onClick:m,"aria-label":t.nextLabel,children:A.jsx(S,{})})]}),A.jsx(e0,{children:Q.map((e,n)=>A.jsx(t0,{$active:n===r,onClick:()=>f(n),"aria-label":`${t.goToLabel} ${n+1}`,"aria-current":n===r?`true`:void 0},n))}),A.jsx(O.Suspense,{fallback:null,children:A.jsx(s,{children:c&&A.jsx(c0,{project:c,onClose:()=>o(null),onPrev:()=>o(e=>Math.max(0,e-1)),onNext:()=>o(e=>Math.min(Q.length-1,e+1)),hasPrev:a>0,hasNext:a<Q.length-1,returnFocusRef:u})})})]})},u0=()=>{let{language:e}=j(),{nav:t}=M();return O.useEffect(()=>{let e=window.location.hash.slice(1);if(!e)return;let t=()=>document.getElementById(e)?.scrollIntoView();return document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0}),()=>window.removeEventListener(`load`,t)},[]),A.jsxs(A.Fragment,{children:[A.jsx(`a`,{className:`skip-link`,href:`#main-content`,children:t.skipLinkLabel}),A.jsx(oo,{"aria-hidden":`true`}),A.jsx(no,{}),A.jsxs(tn,{id:`main-content`,children:[A.jsx(n_,{id:H[e][0].slug}),A.jsx(oc,{id:H[e][1].slug}),A.jsx(l0,{id:H[e][2].slug}),A.jsx(ol,{id:H[e][3].slug})]}),A.jsx(ru,{})]})},d0=o.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  text-align: center;
  background: var(--color-background);
  color: var(--color-text-primary);
`,ev=o.h1`
  margin: 0;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
`,tv=o.p`
  margin: 0;
  max-width: 42ch;
  color: var(--color-text-secondary);
`,nv=o(Z)`
  margin-top: var(--spacing-sm);

  @media (max-width: ${({theme:e})=>e.breakpoint.md}) {
    width: auto;
  }
`,rv=()=>{let{error:e}=M();return A.jsxs(d0,{role:`alert`,children:[A.jsx(ev,{children:e.title}),A.jsx(tv,{children:e.message}),A.jsx(nv,{as:`button`,$variant:`primary`,onClick:()=>window.location.reload(),children:e.reloadLabel})]})},iv=class extends O.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e,t){console.error(`ErrorBoundary caught:`,e,t.componentStack)}render(){return this.state.hasError?A.jsx(rv,{}):this.props.children}},av=f`
  html {
    box-sizing: border-box;
    scrollbar-gutter: stable;
    scroll-padding-top: calc(
      var(--nav-height-actual, var(--nav-height)) + var(--spacing-md)
    );
    scrollbar-width: thin;
    scrollbar-color: var(--color-secondary) var(--color-surface);
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  body {
    min-height: 100vh;
    background-color: var(--color-background);
    overflow-x: hidden;
    overflow-x: clip;
    color: var(--color-text-primary);
    font-family:
      -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen",
      "Ubuntu", "Cantarell", sans-serif;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.6;
    max-width: 100%;
    margin: 0;
    padding: 0;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
  }

  body::before {
    content: "";
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 100vh;
    height: 100lvh;
    background-image: url(${`/Software_Engineer_Portfolio/`}background_light.webp);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    z-index: var(--z-underlay);
  }

  [data-theme="dark"] body::before {
    background-image: url(${`/Software_Engineer_Portfolio/`}background_dark.webp);
  }

  @media (max-width: ${R.breakpoint.lg}) {
    body::before {
      background-image: url(${`/Software_Engineer_Portfolio/`}background_light_mobile.webp);
    }

    [data-theme="dark"] body::before {
      background-image: url(${`/Software_Engineer_Portfolio/`}background_dark_mobile.webp);
    }
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-weight: 700;
    line-height: 1.2;
    margin: 0 0 var(--spacing-md) 0;
    color: var(--color-text-primary);
  }

  h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
  }

  h2 {
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 700;
  }

  h3 {
    font-size: clamp(1.25rem, 3vw, 2rem);
    font-weight: 600;
  }

  p {
    margin: 0 0 var(--spacing-md) 0;
    color: var(--color-text-secondary);
    line-height: 1.7;
  }

  a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color var(--transition-fast);
  }

  a:hover {
    color: var(--color-primary-hover);
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
  }

  img {
    max-width: 100%;
    height: auto;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .skip-link {
    position: fixed;
    top: var(--spacing-sm);
    left: var(--spacing-sm);
    z-index: var(--z-modal);
    padding: var(--spacing-sm) var(--spacing-md);
    background-color: var(--color-primary);
    color: var(--color-on-primary);
    border-radius: var(--radius-md);
    font-weight: 600;
    transform: translateY(calc(-100% - var(--spacing-md)));
    transition: transform var(--transition-fast);
  }

  .skip-link:focus-visible {
    transform: translateY(0);
    color: var(--color-on-primary);
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-surface);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-secondary);
    border-radius: var(--radius-md);
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-primary);
  }

  @media (max-width: ${R.breakpoint.xl}) {
    /* Hide scrollbar for tablets and mobile devices */
    ::-webkit-scrollbar {
      display: none;
      width: 0;
      background: transparent;
    }

    html,
    * {
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
  }

  /* Focus styles for accessibility — keyboard only */
  *:focus {
    outline: none;
  }

  *:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  /* Selection styles */
  ::selection {
    background-color: var(--color-primary);
    color: var(--color-white);
  }

  /* While the talking portrait plays, freeze every decorative animation
     mid-pose — cumulative animation load starves the media pipeline into a
     waiting-state stall on low-end Android (verified on-device). */
  .portrait-playing *,
  .portrait-playing *::before,
  .portrait-playing *::after {
    animation-play-state: paused !important;
  }
`,ov=m`
${nn}
${av}
`;navigator.webdriver&&(d.skipAnimations=!0),st.createRoot(document.getElementById(`root`)).render(A.jsx(O.StrictMode,{children:A.jsx(dt,{children:A.jsx(an,{children:A.jsxs(l,{theme:R,children:[A.jsx(ov,{}),A.jsx(ee,{features:x,strict:!0,children:A.jsx(b,{reducedMotion:`user`,children:A.jsx(iv,{children:A.jsx(u0,{})})})})]})})})}));export{I as a,R as i,r_ as n,M as o,Z as r,j as s,o_ as t};