const Icon = ({ d, s = 22 }) => (
  <svg aria-hidden="true"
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
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const el = card.current,
      r = el.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
    el.style.setProperty('--x', x * 100 + '%');
    el.style.setProperty('--y', y * 100 + '%');
  };
  return (
    <div className="profile-page w-full max-w-5xl mx-auto">
      <SectionHeading>About Me</SectionHeading>
      <div className="profile-intro grid gap-8 lg:gap-12">
        <div data-reveal="left">
          <div
            ref={card}
            onPointerMove={tilt}
            onPointerLeave={() => (card.current.style.transform = '')}
            className="h-full rounded-3xl p-px transition-transform duration-200"
            style={{
              background:
                'linear-gradient(150deg,rgba(169,200,245,.85),rgba(169,200,245,.12) 35%,rgba(255,255,255,.06) 65%,rgba(169,200,245,.55))',
            }}
          >
            <div
              className="flex h-full flex-col rounded-3xl p-5 sm:p-7"
              style={{
                background:
                  'radial-gradient(circle at var(--x,25%) var(--y,0%),rgba(169,200,245,.18),transparent 55%),radial-gradient(circle at 100% 100%,rgba(120,160,235,.12),transparent 55%),#0a0a0c',
              }}
            >
              <h3 className="text-2xl font-bold">Tanish Upreti</h3>
              <p className="m">Toronto, ON</p>
              <div className="mt-4 pl-3 border-l-2 border-emerald-300/60">
                <p className="text-sm text-zinc-300">Full-time availability</p>
                <p className="font-semibold text-emerald-200">May 2027</p>
              </div>
              <div className="mt-5 grid flex-1 content-evenly gap-3">
                {EDUCATION.map(([school, degree, field, dates]) => (
                  <div key={school} className="flex items-center gap-3 rounded-xl bg-white/[.05] border border-white/10 p-3">
                    <span aria-hidden="true" className={degree === 'MEng' ? 'school-crest uoft' : 'school-crest ubc'} />
                    <div>
                      <p className="text-sm text-zinc-300">{school}</p>
                      <p className="font-bold leading-snug my-1">{degree} {field}</p>
                      <p className="m">{dates}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div data-reveal="right" className="flex flex-col justify-between gap-5 text-lg leading-relaxed">
          <p>I'm Tanish, an electrical engineering graduate from UBC, currently pursuing a master's in Electrical and Computer Engineering at U of T. I'm especially drawn to where hardware and software meet.</p>
          <p>I've always enjoyed understanding how things work, whether it's an electrical system, a piece of hardware or a software application. My interests span power systems, computer engineering, artificial intelligence and software development. That curiosity drives most of what I build.</p>
          <p>Outside of academics, I've been involved in student leadership, academic advocacy and community service. I also enjoy gaming and exploring new technologies.</p>
        </div>
      </div>
      <div className="grid gap-8 mt-10 max-w-[60rem] mx-auto">
        {[['Leadership', LEADERSHIP], ['Certifications', CERTIFICATIONS]].map(([title, items]) => (
          <section key={title} data-reveal="" className="flex flex-col">
            <h3 className="text-xl font-bold text-center mb-5">{title}</h3>
            <ul className="grid md:grid-cols-3 gap-3">
              {items.map(([name, by, when, icon]) => (
                <li key={name} className="shine flex flex-col items-center justify-center rounded-xl border border-white/15 bg-[#0c0c0f] p-3 text-center motion-safe:hover:-translate-y-1 hover:border-white/50 transition">
                  <span className="w-9 h-9 rounded-full grid place-items-center border border-white/35 text-sky-200">
                    <Icon d={icon} s={19} />
                  </span>
                  <h4 className="font-semibold text-white text-[15px] leading-snug mt-1.5">{name}</h4>
                  <p className="text-sm text-slate-300 mt-0.5">{by}</p>
                  <p className="m">{when}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <nav data-reveal="" aria-label="Contact" className="profile-contact mt-12 mx-auto grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-3xl border border-white/15 bg-[#0c0c0f]/90 p-1.5">
        {CONTACT_LINKS.map(([label, title, href, icon]) => {
          const content = <><Icon d={icon} s={20} />{label}</>;
          return href ? (
            <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer" title={title}>{content}</a>
          ) : (
            <button key={label} onClick={cv} aria-haspopup="dialog">{content}</button>
          );
        })}
      </nav>
    </div>
  );
}
