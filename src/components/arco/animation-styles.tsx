export function ArcoAnimationStyles() {
  return <style>{`
    [data-arco-page] .arco-rise,[data-arco-page] .arco-scale { animation:none; }
    [data-arco-page] [data-arco-photo] { overflow:hidden; }
    [data-arco-page] [data-arco-photo] > img { transition:transform 1.8s cubic-bezier(.37,0,.2,1); }
    @media(hover:hover) and (pointer:fine) {
      [data-arco-page] [data-arco-photo]:hover > img { transform:scale(1.015); }
    }
    [data-arco-page] .arco-action {
      position:relative; overflow:hidden; isolation:isolate;
      --arco-fill:#16456F; --arco-hover:#fff;
      transition:color .35s,border-color .35s,transform .25s ease-out;
    }
    [data-arco-page] .arco-action-light { --arco-fill:#DCECF5; --arco-hover:#123A5C; }
    [data-arco-page] .arco-action-outline { --arco-fill:#fff; --arco-hover:#123A5C; }
    [data-arco-page] .arco-action::before {
      content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
      background:var(--arco-fill); transform:translateY(101%);
      transition:transform .5s cubic-bezier(.16,1,.3,1);
    }
    [data-arco-page] .arco-action:hover,[data-arco-page] .arco-action:focus-visible { color:var(--arco-hover); }
    [data-arco-page] .arco-action:hover::before,[data-arco-page] .arco-action:focus-visible::before { transform:translateY(0); }
    [data-arco-page] .arco-action:active { transform:scale(.98); }
    [data-arco-page] .arco-action svg { transition:transform .5s cubic-bezier(.16,1,.3,1); }
    @media(prefers-reduced-motion:reduce) {
      [data-arco-page] *,[data-arco-page] *::before { transition:none!important; animation:none!important; scroll-behavior:auto!important; }
      [data-arco-page] [data-arco-photo]:hover > img { transform:none; }
    }
  `}</style>;
}
