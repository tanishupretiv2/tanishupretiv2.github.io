// Project carousel with pointer, swipe, wheel and keyboard navigation.

function ProjectFilters({ filter, setFilter }) {
  return (
    <div role="group" aria-label="Project categories" className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-5">
      {PROJECT_FILTERS.map(name => (
        <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}
          className={'rounded-full border px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm transition-colors focus-visible:outline-sky-200 ' +
            (filter === name ? 'border-sky-200 bg-sky-200/10 text-sky-200' : 'border-white/20 text-slate-300 hover:border-sky-200')}>
          {name}
        </button>
      ))}
    </div>
  );
}

function SectionHeading({ children }) {
  return <h2 className="section-heading text-4xl font-bold text-center"><span className="block">{children}</span></h2>;
}

const ProjectCarousel = React.memo(function ProjectCarousel({ open, archive, filter, setFilter, matches }) {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <SectionHeading>Projects</SectionHeading>
      <ProjectFilters filter={filter} setFilter={setFilter} />
      <ProjectPages key={filter} open={open} matches={matches} />
      <p className="text-center mt-1" aria-live="polite">
        <button className="u m" onClick={archive}>
          See all {matches.length} in the archive
        </button>
      </p>
    </div>
  );
});

function ProjectPages({ open, matches }) {
  const [pg, setPg] = useState(0),
    [dx, setDx] = useState(0),
    drag = useRef(null),
    moved = useRef(false),
    wheel = useRef(0),
    dragFrame = useRef(null),
    dragOffset = useRef(0),
    pending = useRef(0),
    previousPage = useRef(0),
    n = Math.ceil(matches.length / 4);
  useEffect(() => () => {
    pending.current++;
    cancelAnimationFrame(dragFrame.current);
  }, []);
  const go = async (k, focusCard = false) => {
    const next = (k + n) % n;
    const request = ++pending.current;
    // A pagination jump can skip both prefetched neighbors.
    if (Math.abs(next - pg) > 1 && Math.abs(next - pg) < n - 1) {
      await Promise.allSettled(matches.slice(next * 4, next * 4 + 4).map(i => {
        const image = new Image();
        image.src = PROJECTS[i].thumbnail;
        return image.decode();
      }));
    }
    if (request !== pending.current) return;
    previousPage.current = pg;
    setPg(next);
    if (focusCard) requestAnimationFrame(() => focusCard.querySelector('[aria-hidden="false"] .hud')?.focus({ preventScroll: true }));
  };
  const down = (e) => {
    drag.current = { x: e.clientX, w: e.currentTarget.offsetWidth };
    moved.current = false;
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const x = e.clientX - d.x;
    if (!moved.current && Math.abs(x) < 8) return;
    if (!moved.current) {
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    dragOffset.current = x / d.w;
    if (dragFrame.current === null) {
      dragFrame.current = requestAnimationFrame(() => {
        dragFrame.current = null;
        setDx(dragOffset.current);
      });
    }
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    if (dragFrame.current !== null) {
      cancelAnimationFrame(dragFrame.current);
      dragFrame.current = null;
    }
    const offset = dragOffset.current;
    if (Math.abs(offset) > 0.15) go(pg + (offset < 0 ? 1 : -1));
    dragOffset.current = 0;
    setDx(0);
  };
  const spin = (e) => {
    if (
      Math.abs(e.deltaX) < 30 ||
      Math.abs(e.deltaX) < Math.abs(e.deltaY) ||
      Date.now() - wheel.current < 600
    )
      return;
    wheel.current = Date.now();
    go(pg + Math.sign(e.deltaX));
  };
  const arrow = (d, label) => (
    <button
      aria-label={label}
      onClick={() => go(pg + d)}
      className="group w-14 h-14 rounded-full grid place-items-center p-[2px] bg-gradient-to-br from-sky-200 to-zinc-500 shadow-[0_0_24px_rgba(255,255,255,.14)] hover:scale-110 active:scale-95 transition"
    >
      <span className="w-full h-full rounded-full grid place-items-center bg-[#0c0c0f] group-hover:bg-transparent transition">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
        </svg>
      </span>
    </button>
  );
  return (
    <div
      onKeyDown={(e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        go(pg + (e.key === 'ArrowRight' ? 1 : -1), e.target.closest('.hud') && e.currentTarget);
      }}
    >
      <div
        className="grid cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: 1400, touchAction: 'pan-y', overflowX: 'clip' }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={up}
        onWheel={spin}
        onClickCapture={(e) => {
          if (moved.current) {
            e.stopPropagation();
            moved.current = false;
          }
        }}
      >
        {Array.from({ length: n }, (_, k) => {
          const o = k - pg + dx,
            a = Math.abs(o);
          return (
            <div
              key={k}
              aria-hidden={k !== pg}
              className="grid grid-cols-2 gap-3 sm:gap-5 p-1"
              style={{
                gridArea: '1/1',
                gridTemplateRows: matches.length - k * 4 <= 2 ? '1fr 1fr' : undefined,
                opacity: Math.max(0, 1 - a),
                visibility: a < 1.2 ? 'visible' : 'hidden',
                pointerEvents: k === pg ? 'auto' : 'none',
                transform: prefersReducedMotion
                  ? 'none'
                  : `translateX(${o * 75}%) translateZ(${-a * 320}px) rotateY(${o * -55}deg)`,
                transition:
                  drag.current || prefersReducedMotion
                    ? 'none'
                    : 'transform .8s cubic-bezier(.2,.85,.2,1),opacity .6s,visibility .8s',
              }}
            >
              {matches.slice(k * 4, k * 4 + 4).map((i, j) => {
                const p = PROJECTS[i],
                  f = FEATURED_PROJECT_INDICES.indexOf(i);
                return (
                  <div
                    key={i}
                    className="flex"
                    style={{
                      transform:
                        k === pg || prefersReducedMotion
                          ? 'none'
                          : `translateY(${30 + j * 22}px) scale(.9)`,
                      transition: `transform .7s cubic-bezier(.2,1.3,.3,1) ${j * 70}ms`,
                    }}
                  >
                    <button
                      tabIndex={k === pg ? 0 : -1}
                      onClick={(event) => open(i, event.currentTarget)}
                      onMouseEnter={() => (sceneState.lock = f < 0 ? null : f)}
                      onMouseLeave={event => {
                        if (!event.currentTarget.closest('[inert]')) sceneState.lock = null;
                      }}
                      className="hud group w-full text-left hover:-translate-y-1 hover:!border-sky-200 transition flex flex-col"
                    >
                      <div className="overflow-hidden">
                        <div className="transition-transform duration-500 group-hover:scale-105 [&>svg]:!rounded-none">
                          {k === previousPage.current || Math.abs(k - pg) <= 1 || Math.abs(k - pg) === n - 1
                            ? <ProjectIllustration i={i} priority={k === pg ? 'high' : 'low'} />
                            : <div className="aspect-[2/1]" />}
                        </div>
                      </div>
                      <div className="px-3 sm:px-4 py-2">
                        <h3 className="text-sm sm:text-lg font-bold leading-snug">{p.name}</h3>
                        <div className="m text-xs text-slate-400 mt-1">{p.date}</div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-snug mt-0.5">
                          {PROJECT_DESCRIPTIONS[i]}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {n > 1 && <div className="flex items-center justify-center gap-3 sm:gap-5 mt-4">
        {arrow(-1, 'Previous projects')}
        <div className="flex gap-1">
          {Array.from({ length: n }, (_, k) => (
            <button
              key={k}
              aria-label={'Show page ' + (k + 1)}
              aria-current={k === pg}
              onClick={() => go(k)}
              className="py-3 px-0.5"
            >
              <span
                className={
                  'block h-1.5 rounded-full transition-all duration-500 ' +
                  (k === pg ? 'w-10 bg-sky-200 shadow-[0_0_14px_#a9c8f5]' : 'w-4 bg-white/25')
                }
              />
            </button>
          ))}
        </div>
        {arrow(1, 'Next projects')}
      </div>}
    </div>
  );
}
