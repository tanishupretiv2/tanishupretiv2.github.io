function projectFromUrl() {
  const slug = new URLSearchParams(location.search).get('project');
  const id = PROJECTS.findIndex((project) => project.slug === slug);
  return id < 0 ? null : id;
}

function App() {
  const [nav, setNav] = useState('home'),
    [lab, setLab] = useState(projectFromUrl),
    [arch, setArch] = useState(false),
    [filter, setFilter] = useState(PROJECT_FILTERS[0]),
    [cv, setCv] = useState(false);
  const matches = React.useMemo(() => filter === PROJECT_FILTERS[0]
    ? PROJECT_DISPLAY_ORDER
    : PROJECT_DISPLAY_ORDER.filter(i => PROJECTS[i].categories.includes(filter)), [filter]);
  const opener = useRef(null);
  const openArchive = React.useCallback((event) => {
    opener.current = event.currentTarget;
    setArch(true);
  }, []);
  const openProject = React.useCallback((id, trigger) => {
    if (trigger) opener.current = trigger;
    const url = new URL(location.href);
    const current = projectFromUrl();
    const depth = current === null ? 0 : history.state?.projectDepth;
    url.searchParams.set('project', PROJECTS[id].slug);
    url.hash = '';
    history.pushState({
      projectDepth: depth == null ? null : depth + 1,
      pageY: current === null ? scrollY : history.state?.pageY ?? scrollY,
    }, '', url);
    setArch(false);
    setLab(id);
  }, []);
  useEffect(() => {
    if (lab !== null || arch || !opener.current) return;
    // History traversal can reset focus after the dialog has unmounted.
    const frame = requestAnimationFrame(() => {
      opener.current.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [lab, arch]);
  function closeProject() {
    if (history.state?.projectDepth) {
      history.go(-history.state.projectDepth);
      return;
    }
    const url = new URL(location.href);
    url.searchParams.delete('project');
    history.replaceState(null, '', url);
    setLab(null);
  }
  useEffect(() => {
    function restore(event) {
      setArch(false);
      setCv(false);
      setLab(projectFromUrl());
      if (event.state?.pageY != null) {
        window.scrollTo({ top: event.state.pageY, behavior: 'instant' });
      }
    }
    addEventListener('popstate', restore);
    return () => removeEventListener('popstate', restore);
  }, []);
  useEffect(() => {
    const home = document.getElementById('home');
    const projects = document.getElementById('projects');
    const stops = [...document.querySelectorAll('[data-stop]')];
    const sections = ['home', 'projects', 'experience', 'about'];
    let frame = null;
    let lastFade = -1;
    let lastNav = 'home';

    function update() {
      frame = null;
      const scroll = scrollY;
      const offsets = stops.map((stop) => stop.offsetTop);
      let index = 0;
      while (index < 3 && scroll >= offsets[index + 1] - 1) index++;
      sceneState.t =
        index < 3
          ? index + Math.max(0, (scroll - offsets[index]) / (offsets[index + 1] - offsets[index]))
          : 3;
      const section = sections[Math.round(sceneState.t)];
      const fade = Math.min(1, scroll / innerHeight);

      // Read layout first, then make only the visual updates that actually changed.
      if (fade !== lastFade) {
        home.style.setProperty('--s', fade);
        lastFade = fade;
      }
      if (section !== lastNav) {
        setNav(section);
        lastNav = section;
      }
    }

    function scheduleUpdate() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(
      ([entry]) => projects.classList.toggle('seen', entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(projects);
    addEventListener('scroll', scheduleUpdate, { passive: true });
    addEventListener('resize', scheduleUpdate);
    update();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

    return () => {
      removeEventListener('scroll', scheduleUpdate);
      removeEventListener('resize', scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  const stop = 'relative min-h-screen flex items-center justify-center px-4 sm:px-10 py-16';
  return (
    <>
      <ChipScene />
      <nav
        aria-label="Main"
        className="fixed top-0 inset-x-0 z-40 flex justify-center gap-3 sm:gap-7 px-3 sm:px-10 py-2 m bg-gradient-to-b from-[#050506] to-transparent"
        style={{ paddingTop: 'calc(.5rem + env(safe-area-inset-top,0px))' }}
      >
        {['home', 'projects', 'experience', 'about'].map((id) => (
          <a key={id} href={'#' + id} className={'u capitalize ' + (nav === id ? 'on' : '')}>
            {id}
          </a>
        ))}
        <button onClick={() => setCv(true)} className="u">
          Resume ↗
        </button>
      </nav>
      <main className="relative z-10">
        <section
          data-stop
          id="home"
          className="relative min-h-screen flex flex-col items-center justify-end text-center px-4 pb-10"
        >
          <h1 aria-label="Tanish Upreti" className="name">
            {[...'Tanish Upreti'].map((c, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{ animationDelay: 1.6 + i * 0.05 + 's,' + i * -0.25 + 's' }}
              >
                {c === ' ' ? '\u00a0' : c}
              </span>
            ))}
          </h1>
          <p className="mt-2 max-w-xl text-base sm:text-lg text-zinc-300">
            Exploring the intersection of electrical engineering, computing and AI.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {['U of T MEng ECE', 'UBC BASc EE', 'Available May 2027'].map((x) => (
              <span
                key={x}
                className="m rounded-full border border-sky-200/50 bg-[#0c0c0f]/80 px-4 py-1"
              >
                {x}
              </span>
            ))}
          </div>
          <a
            href="#projects"
            className="inline-block mt-6 m !text-sky-200 animate-bounce motion-reduce:animate-none"
          >
            Scroll to explore ↓
          </a>
        </section>
        <section data-stop id="projects" className={stop}>
          <ProjectCarousel open={openProject} archive={openArchive} filter={filter} setFilter={setFilter} matches={matches} />
        </section>
        <section data-stop id="experience" className={stop}>
          <Experience />
        </section>
        <section data-stop id="about" className={stop}>
          <About cv={() => setCv(true)} />
        </section>
      </main>
      {lab !== null && <ProjectDetails i={lab} navigate={openProject} onClose={closeProject} />}
      {arch && (
        <Modal label="Archive" onClose={() => setArch(false)}>
          <h2 className="text-3xl font-bold mb-3" aria-live="polite">Archive ({matches.length})</h2>
          <ProjectFilters filter={filter} setFilter={setFilter} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {matches.map((i) => (
              <a key={i} className="hud p-4 hover:!border-sky-200"
                href={'?project=' + PROJECTS[i].slug}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  openProject(i);
                }}>
                <ProjectIllustration i={i} />
                <h3 className="font-bold mt-2">{PROJECTS[i].name}</h3>
                <p className="m">
                  {PROJECTS[i].date}
                  <br />
                  {metricText(PROJECTS[i])}
                </p>
              </a>
            ))}
          </div>
        </Modal>
      )}
      {cv && (
        <Modal label="Resume" onClose={() => setCv(false)}>
          <div className="hud max-w-2xl mx-auto p-6">
            <h2 className="text-3xl font-bold">Tanish Upreti</h2>
            <p className="m">
              Toronto, ON · {EMAIL}
              <br />
              github.com/tanishupretiv2 · linkedin.com/in/tanishupreti
            </p>
            <h3 className="mt-5 font-bold text-sky-200">Education</h3>
            {EDUCATION.map((x) => (
              <p key={x}>{x}</p>
            ))}
            <h3 className="mt-5 font-bold text-sky-200">Experience</h3>
            {[...WORK_EXPERIENCE].reverse().map((j) => (
              <div key={j.when} className="mb-3">
                <p className="font-bold">
                  BC Hydro, {j.team} ({j.when})
                </p>
                <p>{j.role}</p>
                {j.did.slice(1).map(([h, x]) => (
                  <p key={h}>{x}</p>
                ))}
              </div>
            ))}
            <h3 className="mt-5 font-bold text-sky-200">Projects</h3>
            {FEATURED_PROJECTS.map((s) => (
              <p key={s.title}>
                {s.title} ({s.p.date}): {s.line}
              </p>
            ))}
            <h3 className="mt-5 font-bold text-sky-200">Leadership and certificates</h3>
            {LEADERSHIP_AND_CERTIFICATIONS.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
