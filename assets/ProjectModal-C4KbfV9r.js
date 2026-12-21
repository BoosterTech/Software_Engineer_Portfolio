import{a as e}from"./rolldown-runtime-Dd404Og2.js";import{a as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./index-BnbdIS_0.js";import{B as ee,F as c,H as l,K as u,L as d,W as f,a as p,g as m,i as h,j as g,q as _,v,z as y}from"./vendor-D_wh-GOq.js";var b=e(_()),x=y(),S=c(l.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(var(--color-black-rgb), 0.8);
  backdrop-filter: blur(6px);
  padding: var(--spacing-lg);

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    padding: 0;
  }
`,C=c(l.div)`
  position: relative;
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: 0 24px 80px rgba(var(--color-black-rgb), 0.5);

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    max-width: 100%;
    height: 100%;
    max-height: none;
    border-radius: 0;
    border: none;
  }
`,w=c.div`
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  touch-action: pan-y;
  max-height: 90vh;
  height: 100%;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 4px;
  }
  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    max-height: none;
  }
`,T=d`
  position: absolute;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: rgba(var(--color-surface-rgb), 0.9);
  color: var(--color-text-primary);
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
  backdrop-filter: blur(8px);

  &:hover {
    background: var(--color-primary);
    color: var(--color-white);
    border-color: var(--color-primary);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,E=c.button`
  ${T}
  top: max(var(--spacing-md), env(safe-area-inset-top, 0px));
  right: max(var(--spacing-md), env(safe-area-inset-right, 0px));
`,D=c.button`
  ${T}
  top: 50%;
  transform: translateY(-50%);
  ${({$left:e})=>e?`left: var(--spacing-md);`:`right: var(--spacing-md);`}

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    display: none;
  }
`,O=c(l.div)`
  position: relative;
  overflow: clip;
`,k=c(l.div)`
  background: var(--color-surface);
`,A=c.div`
  position: relative;
  border-bottom: 1px solid var(--color-border);

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      width: 72px;
      z-index: var(--z-raised);
      pointer-events: none;
    }

    &::before {
      left: 0;
      background: linear-gradient(
        90deg,
        rgba(var(--color-black-rgb), 0.55) 0%,
        transparent 100%
      );
    }

    &::after {
      right: 0;
      background: linear-gradient(
        -90deg,
        rgba(var(--color-black-rgb), 0.55) 0%,
        transparent 100%
      );
    }
  }
`,j=c.img`
  width: 100%;
  height: auto;
  max-height: 450px;
  object-fit: contain;
  object-position: top center;
  display: block;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  background: var(--color-terminal-bg);
  opacity: ${({$loaded:e})=>+!!e};
  transition: opacity 0.3s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  @media (max-width: ${({theme:e})=>e.breakpoint.lg}) {
    border-radius: 0;
  }

  @media (max-height: 500px) {
    max-height: 200px;
  }
`,M=c.div`
  padding: var(--spacing-xl) var(--spacing-xl) var(--spacing-2xl);

  @media (max-width: ${({theme:e})=>e.breakpoint.sm}) {
    padding: var(--spacing-lg);
  }

  @media (max-height: 500px) {
    padding: var(--spacing-md);
  }
`,N=c.h2`
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0 0 var(--spacing-md) 0;
  line-height: 1.3;
`,P=c.div`
  font-size: 1rem;
  line-height: 1.8;
  color: var(--color-text-secondary);

  p {
    margin: 0 0 var(--spacing-md) 0;
  }

  p:last-child {
    margin-bottom: 0;
  }

  ul {
    margin: 0;
    padding-left: var(--spacing-lg);
  }

  li {
    margin-bottom: var(--spacing-xs);
  }

  li:last-child {
    margin-bottom: 0;
  }
`,F=c.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin: var(--spacing-lg) 0;
`,I=c.span`
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-xxs) var(--spacing-sm);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-primary);
  background: rgba(var(--color-text-primary-rgb), 0.08);
  border: 1px solid rgba(var(--color-text-primary-rgb), 0.18);
  border-radius: var(--radius-md);
`,L=c.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
`,R=c(a)`
  min-height: 36px;
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: 0.9rem;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;

  ${({$secondary:e})=>e?d`
          color: var(--color-text-primary);
          background: transparent;
          border: 1px solid rgba(var(--color-text-primary-rgb), 0.35);

          &:hover {
            background: rgba(var(--color-text-primary-rgb), 0.1);
            border-color: var(--color-text-primary);
          }
        `:d`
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
    width: 16px;
    height: 16px;
  }
`,z=u(),B=({project:e,onClose:a,onPrev:c,onNext:l,hasPrev:u,hasNext:d,returnFocusRef:_})=>{let{language:y}=o(),{projects:T}=i(),B=ee(),V=t(`(max-width: ${n.breakpoint.lg})`),H=b.useRef(null),U=b.useRef(null),W=b.useRef(null),[G,K]=b.useState(0),[q,J]=b.useState(null),Y=b.useCallback(()=>{K(-1),c()},[c]),X=b.useCallback(()=>{K(1),l()},[l]);if(b.useEffect(()=>{if(!e)return;let t=_?.current??document.activeElement,n=window.scrollY;return document.body.style.position=`fixed`,document.body.style.top=`-${n}px`,document.body.style.left=`0`,document.body.style.right=`0`,W.current?.focus(),()=>{document.body.style.position=``,document.body.style.top=``,document.body.style.left=``,document.body.style.right=``,window.scrollTo(0,n),t instanceof HTMLElement&&t.focus({preventScroll:!0})}},[!!e]),b.useEffect(()=>{if(!e)return;let t=e=>{if(e.key===`Escape`)a();else if(e.key===`ArrowLeft`&&u&&Y(),e.key===`ArrowRight`&&d&&X(),e.key===`Tab`&&H.current){let t=H.current.querySelectorAll(`button, a[href], [tabindex]:not([tabindex="-1"])`);if(!t.length)return;let n=t[0],r=t[t.length-1];H.current.contains(document.activeElement)?e.shiftKey&&document.activeElement===n?(r.focus(),e.preventDefault()):!e.shiftKey&&document.activeElement===r&&(n.focus(),e.preventDefault()):(n.focus(),e.preventDefault())}};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e,a,Y,X,u,d]),b.useEffect(()=>{U.current?.scrollTo({top:0})},[e]),!e)return null;let Z=e.modalImageURL||e.imageURL,Q=B?{duration:.15}:{type:`spring`,stiffness:420,damping:34},te=B?{opacity:0}:{scale:.95,opacity:0,y:16},ne=B?{opacity:0}:{scale:.97,opacity:0,y:8,transition:{duration:.16,ease:`easeIn`}},$=B?0:55,re=B?{duration:.15}:{type:`spring`,stiffness:260,damping:28};return x.createPortal(z.jsx(S,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:B?.1:.18},onClick:a,"data-testid":`project-modal-backdrop`,children:z.jsxs(C,{ref:H,role:`dialog`,"aria-modal":`true`,"aria-label":e.title[y],"aria-describedby":`project-modal-description`,initial:te,animate:{scale:1,opacity:1,y:0},exit:ne,transition:Q,onClick:e=>e.stopPropagation(),drag:V?`x`:!1,dragConstraints:{left:0,right:0},dragElastic:0,dragMomentum:!1,dragDirectionLock:!0,onDragEnd:(e,t)=>{let{offset:n,velocity:r}=t;(n.x<-60||r.x<-400)&&d?X():(n.x>60||r.x>400)&&u&&Y()},style:{touchAction:V?`pan-y`:`auto`},children:[z.jsx(E,{ref:W,onClick:a,"aria-label":T.closeLabel,children:z.jsx(g,{})}),u&&z.jsx(D,{$left:!0,onClick:Y,"aria-label":T.previousLabel,children:z.jsx(h,{})}),d&&z.jsx(D,{onClick:X,"aria-label":T.nextLabel,children:z.jsx(p,{})}),z.jsx(w,{ref:U,children:z.jsx(O,{layout:!0,children:z.jsx(f,{mode:`popLayout`,initial:!1,children:z.jsxs(k,{initial:{opacity:0,x:`${$*G}%`},animate:{opacity:1,x:0,scale:1},exit:{opacity:0,scale:B?1:.95,x:`${-$*G}%`},transition:re,children:[z.jsx(A,{children:z.jsx(j,{$loaded:q===Z,src:Z,width:e.modalImageURL?e.modalImageWidth:r,height:e.modalImageURL?e.modalImageHeight:675,alt:T.screenshotAlt.replace(`{title}`,e.title[y]),onLoad:()=>J(Z)})}),z.jsxs(M,{children:[z.jsx(N,{children:e.title[y]}),z.jsx(P,{id:`project-modal-description`,dangerouslySetInnerHTML:{__html:e.description[y]}}),e.technologies?.length>0&&z.jsx(F,{children:e.technologies.map(e=>z.jsx(I,{children:e},e))}),z.jsxs(L,{children:[e.variant===`comingSoon`&&z.jsx(s,{$inline:!0,children:T.comingSoonLabel}),e.GitHubPagesURL&&z.jsxs(R,{href:e.GitHubPagesURL,target:`_blank`,rel:`noopener noreferrer`,children:[z.jsx(m,{}),e.GitHubPagesURLTag?.[y]||`Live Demo`]}),e.GitHubRepoURL&&z.jsxs(R,{$secondary:!0,href:e.GitHubRepoURL,target:`_blank`,rel:`noopener noreferrer`,children:[z.jsx(v,{}),e.GitHubRepoURLTag?.[y]||`GitHub`]})]})]})]},e.title.English)})})})]})}),document.body)};export{B as default};