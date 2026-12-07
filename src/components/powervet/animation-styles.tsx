export function PowervetAnimationStyles() {
  return <style>{`
    [data-powervet-page] .powervet-rise { animation:none; }
    [data-powervet-page] [data-pv-photo] > img {
      transform:scale(1);
      transition:transform 1.8s cubic-bezier(.37,0,.2,1);
    }
    @media(hover:hover) and (pointer:fine) {
      [data-powervet-page] [data-pv-photo]:hover > img { transform:scale(1.018); }
    }
    /* Lucas's vertical fill, with Powervet's original colors. */
    [data-powervet-page] .pv-action {
      position:relative; overflow:hidden; isolation:isolate;
      --pv-fill:#365233; --pv-hover-text:#fff;
      transition:color .35s ease,border-color .35s ease,transform .25s ease-out;
    }
    [data-powervet-page] .pv-action-light { --pv-fill:#DDD6C8; --pv-hover-text:#021C00; }
    [data-powervet-page] .pv-action-outline { --pv-fill:#F4F1EB; --pv-hover-text:#021C00; }
    [data-powervet-page] .pv-action::before {
      content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
      background:var(--pv-fill); transform:translateY(101%);
      transition:transform .5s cubic-bezier(.16,1,.3,1);
    }
    [data-powervet-page] .pv-action:hover,
    [data-powervet-page] .pv-action:focus-visible { color:var(--pv-hover-text); }
    [data-powervet-page] .pv-action:hover::before,
    [data-powervet-page] .pv-action:focus-visible::before { transform:translateY(0); }
    [data-powervet-page] .pv-action:active { transform:scale(.98); }
    [data-powervet-page] .pv-action > svg { transition:transform .5s cubic-bezier(.16,1,.3,1); }
    [data-powervet-page] nav a { position:relative; }
    [data-powervet-page] header nav a::after {
      content:""; position:absolute; bottom:-5px; left:0; right:0; height:1px;
      background:currentColor; transform:scaleX(0); transform-origin:right;
      transition:transform .5s cubic-bezier(.16,1,.3,1);
    }
    [data-powervet-page] header nav a:hover::after,
    [data-powervet-page] header nav a:focus-visible::after { transform:scaleX(1); transform-origin:left; }
    @media(prefers-reduced-motion:reduce) {
      [data-powervet-page] *,[data-powervet-page] *::before,[data-powervet-page] *::after {
        transition:none!important; animation:none!important; scroll-behavior:auto!important;
      }
      [data-powervet-page] [data-pv-photo]:hover > img { transform:none; }
    }
  `}</style>;
}
