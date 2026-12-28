function projectUrl(slug, href = location.origin) {
  const url = new URL(href);
  url.pathname = '/';
  url.hash = '';
  url.searchParams.delete('project');
  if (slug) {
    if (process.env.NODE_ENV === 'production') url.pathname = '/projects/' + slug + '/';
    else url.searchParams.set('project', slug);
  }
  return url.href;
}

function projectFromUrl() {
  const slug = location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]
    ?? new URLSearchParams(location.search).get('project');
  const id = PROJECTS.findIndex((project) => project.slug === slug);
  return id < 0 ? null : id;
}

function App() {
  const [nav, setNav] = useState('home'),
    [lab, setLab] = useState(projectFromUrl),
    [arch, setArch] = useState(false),
    [filter, setFilter] = useState(() => history.state?.projectFilter || PROJECT_FILTERS[0]),
    [cv, setCv] = useState(false);
  const matches = React.useMemo(() => filter === PROJECT_FILTERS[0]
    ? PROJECT_DISPLAY_ORDER
    : PROJECT_DISPLAY_ORDER.filter(i => PROJECTS[i].categories.includes(filter)), [filter]);
  const opener = useRef(null);
  const archiveReturn = useRef(history.state?.archiveReturn);
  const archiveGrid = useRef(null);
  React.useLayoutEffect(() => {
    if (!arch || !archiveReturn.current) return;
    const { id, top } = archiveReturn.current;
    archiveGrid.current.closest('[role="dialog"]').scrollTop = top;
    const item = archiveGrid.current.querySelector('[data-project="' + id + '"]');
    // Wait for browser history traversal to finish resetting focus.
    const frame = requestAnimationFrame(() => item?.focus({ preventScroll: true }));
    archiveReturn.current = null;
    return () => cancelAnimationFrame(frame);
  }, [arch]);
  const openArchive = React.useCallback((event) => {
    opener.current = event.currentTarget;
    setArch(true);
  }, []);
  const openProject = React.useCallback((id, trigger) => {
    if (trigger) opener.current = trigger;
    const url = projectUrl(PROJECTS[id].slug, location.href);
    const current = projectFromUrl();
    const depth = current === null ? 0 : history.state?.projectDepth;
    history.pushState({
      projectDepth: depth == null ? null : depth + 1,
      projectFilter: filter,
      archiveReturn: archiveReturn.current,
      pageY: current === null ? scrollY : history.state?.pageY ?? scrollY,
    }, '', url);
    setArch(false);
    setLab(id);
  }, [filter]);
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
    history.replaceState(null, '', projectUrl(null, location.href));
    setLab(null);
  }
  useEffect(() => {
    function restore(event) {
      const id = projectFromUrl();
      if (id !== null) {
        archiveReturn.current = event.state?.archiveReturn;
        setFilter(event.state?.projectFilter || PROJECT_FILTERS[0]);
      }
      setArch(id === null && !!archiveReturn.current);
      setCv(false);
      setLab(id);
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
      entries => entries.forEach(entry => entry.target.classList.toggle('seen', entry.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(projects);
    document.querySelectorAll('#experience .section-heading, #experience .work-tools, #about .section-heading')
      .forEach(heading => observer.observe(heading));
    let revealObserver;
    if (!CSS.supports('animation-timeline: view()') || !CSS.supports('animation-range: cover 0% cover 100%')) {
      revealObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          entry.target.classList.toggle('reveal-pending', !entry.isIntersecting);
        }
      });
      document.querySelectorAll('#experience [data-reveal], #about [data-reveal]')
        .forEach(node => revealObserver.observe(node));
    }
    addEventListener('scroll', scheduleUpdate, { passive: true });
    addEventListener('resize', scheduleUpdate);
    update();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

    return () => {
      removeEventListener('scroll', scheduleUpdate);
      removeEventListener('resize', scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
      observer.disconnect();
      revealObserver?.disconnect();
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
          <nav aria-label="Contact" className="flex flex-wrap justify-center gap-x-5 mt-3 text-sm text-zinc-300">
            {CONTACT_LINKS.filter(([, , href]) => href).map(([label, title, href, d]) => (
              <a key={label} href={href} title={title} target={label === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 transition-colors hover:text-sky-200">
                <Icon d={d} s={17} />{label}
              </a>
            ))}
          </nav>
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
      {lab !== null && <ProjectDetails i={lab} order={matches} navigate={openProject} onClose={closeProject} />}
      {arch && (
        <Modal label="Archive" onClose={() => setArch(false)}>
          <h2 className="text-3xl font-bold mb-3" aria-live="polite">Archive ({matches.length})</h2>
          <ProjectFilters filter={filter} setFilter={setFilter} />
          <div ref={archiveGrid} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {matches.map((i) => (
              <a key={i} data-project={i} className="hud p-4 hover:!border-sky-200"
                href={projectUrl(PROJECTS[i].slug)}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  archiveReturn.current = { id: i, top: event.currentTarget.closest('[role="dialog"]').scrollTop };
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
          <div className="resume-viewer">
            <div className="resume-controls">
              <h2>Tanish Upreti</h2>
              <a href={RESUME_PDF} download>Download PDF</a>
              <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
            </div>
            <object data={RESUME_PDF} type="application/pdf" aria-label="Tanish Upreti resume">
              <a href={RESUME_PDF}>View the resume PDF directly</a>
            </object>
          </div>
        </Modal>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
