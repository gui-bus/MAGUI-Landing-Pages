export function VittaAnimationStyles() {
  return (
    <style>{`
      @keyframes vitta-fade-up {
        from { opacity: 0; transform: translateY(28px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes vitta-soft-zoom {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.055); }
      }

      @keyframes vitta-hero-primary {
        0%, 42% { opacity: 1; transform: scale(1); }
        50%, 92% { opacity: 0; transform: scale(1.035); }
        100% { opacity: 1; transform: scale(1); }
      }

      @keyframes vitta-hero-secondary {
        0%, 42% { opacity: 0; transform: scale(1.035); }
        50%, 92% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(1.035); }
      }

      @keyframes vitta-marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }

      @keyframes vitta-orbit {
        0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
        50% { transform: translate3d(12px, -16px, 0) rotate(7deg); }
      }

      .vitta-reveal {
        animation: vitta-fade-up 0.78s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .vitta-delay-1 { animation-delay: 0.08s; }
      .vitta-delay-2 { animation-delay: 0.16s; }
      .vitta-delay-3 { animation-delay: 0.24s; }

      .vitta-soft-zoom {
        animation: vitta-soft-zoom 18s ease-in-out infinite;
        transform-origin: center;
      }

      .vitta-hero-primary { opacity: 1; }
      .vitta-hero-secondary { opacity: 0; }

      [data-vitta-page] :is(a, button):focus-visible {
        outline: 2px solid #748772;
        outline-offset: 5px;
      }
      [data-vitta-page] :is(section[id], div[id]) { scroll-margin-top: 100px; }
      [data-vitta-method-card] { transition: background-color 350ms ease; }
      [data-vitta-method-card].is-current { background-color: #e2e8de; }
      [data-vitta-page] [data-vitta-protocol-row] {
        transition: background-color 250ms ease, box-shadow 250ms ease;
      }
      [data-vitta-page] [data-vitta-protocol-row]:hover {
        box-shadow: inset 3px 0 #748772;
      }

      .vitta-marquee-track {
        animation: vitta-marquee 26s linear infinite;
      }

      .vitta-orbit {
        animation: vitta-orbit 9s ease-in-out infinite;
      }

      .vitta-card {
        transition: transform 0.35s ease, border-color 0.35s ease, background-color 0.35s ease, color 0.35s ease;
      }

      .vitta-card:hover {
        transform: translateY(-7px);
      }

      .vitta-cta {
        transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }

      @supports (animation-timeline: view()) {
        .vitta-reveal {
          animation-timeline: view();
          animation-range: entry 0% cover 30%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .vitta-reveal,
        .vitta-hero-primary,
        .vitta-hero-secondary,
        .vitta-soft-zoom,
        .vitta-marquee-track,
        .vitta-orbit {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }

        .vitta-hero-secondary {
          display: none !important;
        }

        .vitta-card,
        .vitta-cta {
          transition: none !important;
        }
        [data-vitta-page] *, [data-vitta-page] *::after {
          transition-duration: 0s !important;
        }
      }
    `}</style>
  );
}
