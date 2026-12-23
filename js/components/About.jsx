const Icon = ({ d, s = 22 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

function About({ cv }) {
  const card = useRef();
  const tilt = (e) => {
    if (prefersReducedMotion) return;
    const el = card.current,
      r = el.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
    el.style.setProperty('--x', x * 100 + '%');
    el.style.setProperty('--y', y * 100 + '%');
  };
  const Mark = ({ k }) => <span className="text-white font-bold">{k}</span>;
  const tile =
    'shine group flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0c0c0f] p-4 text-left hover:-translate-y-1 hover:border-white/60 transition';
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid md:grid-cols-[20rem_1fr] gap-10 items-center">
        <div
          ref={card}
          onPointerMove={tilt}
          onPointerLeave={() => (card.current.style.transform = '')}
          className="rounded-3xl p-px transition-transform duration-200"
          style={{
            background:
              'linear-gradient(150deg,rgba(169,200,245,.85),rgba(169,200,245,.12) 35%,rgba(255,255,255,.06) 65%,rgba(169,200,245,.55))',
          }}
        >
          <div
            className="rounded-3xl p-7"
            style={{
              background:
                'radial-gradient(circle at var(--x,25%) var(--y,0%),rgba(169,200,245,.18),transparent 55%),radial-gradient(circle at 100% 100%,rgba(120,160,235,.12),transparent 55%),#0a0a0c',
            }}
          >
            <div className="flex items-start justify-between">
              <div
                className="w-16 h-16 rounded-2xl border border-white/30 grid place-items-center text-2xl font-bold"
                style={{
                  fontFamily: 'Sora',
                  background: 'linear-gradient(160deg,#2a2a31,#0f0f12)',
                }}
              >
                TU
              </div>
              <p className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
                Available May 2027
              </p>
            </div>
            <h3 className="text-2xl font-bold mt-5">Tanish Upreti</h3>
            <p className="m">Toronto, ON · Full-time</p>
            <div className="mt-5 space-y-3">
              {[
                ['University of Toronto', 'MEng, ECE', '2025–2027 (expected)'],
                [
                  'University of British Columbia',
                  'BASc, Electrical',
                  '2021–2025 · Dean’s List 2024–2025',
                ],
              ].map(([u, d, y]) => (
                <div key={u} className="rounded-xl bg-white/[.05] border border-white/10 p-3">
                  <p className="text-xs text-zinc-400">{u}</p>
                  <p className="font-bold">{d}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{y}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-5xl font-bold">About me</h2>
          <p className="mt-5 text-xl">
            I’m Tanish, an <Mark k="electrical engineer" /> from UBC now doing my{' '}
            <Mark k="MEng in ECE" /> at U of T.
          </p>
          <p className="mt-4">
            At BC Hydro I worked on EV and feeder data one summer and on workflow and database speed
            the next. My projects run from FPGA labs and a CMOS full adder to reinforcement
            learning, language models and Windows performance diagnostics.
          </p>
          <p className="mt-4">
            Before and during school I was an Army Cadets Warrant Officer, Eng Soc Academic Director
            and EE representative on the UBC PAF Committee.
          </p>
        </div>
      </div>
      <h3 className="text-xl font-bold text-center mt-12 mb-4">Certifications</h3>
      <ul className="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
        {CERTIFICATIONS.map(([n, by, when, d]) => (
          <li
            key={n}
            className="shine rounded-xl border border-white/15 bg-[#0c0c0f] p-3 text-center hover:-translate-y-1 hover:border-white/50 transition"
          >
            <span className="mx-auto w-10 h-10 rounded-full grid place-items-center border border-white/35 text-sky-200">
              <Icon d={d} s={18} />
            </span>
            <p className="font-bold text-sm mt-2">{n}</p>
            <p className="text-xs text-zinc-400">
              {by} · {when}
            </p>
          </li>
        ))}
      </ul>
      <nav
        aria-label="Contact"
        className="mt-14 mx-auto w-fit flex flex-wrap justify-center gap-1 rounded-3xl border border-white/15 bg-[#0c0c0f]/90 p-1.5"
      >
        {CONTACT_LINKS.map(([l, sub, h, d]) => {
          const c =
              'flex items-center gap-2 rounded-full px-5 py-2.5 font-bold text-sm hover:bg-white hover:text-black transition',
            inner = (
              <>
                <Icon d={d} s={18} />
                {l === 'Email' ? 'Email me' : l}
                {l !== 'Email' && ' ↗'}
              </>
            );
          return h ? (
            <a key={l} href={h} target="_blank" rel="noreferrer" title={sub} className={c}>
              {inner}
            </a>
          ) : (
            <button key={l} onClick={cv} className={c}>
              {inner}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
