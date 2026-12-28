function RangeComparison({ data }) {
  const { max, unit, series, rows, note } = data;
  return (
    <figure className="comparison">
      <div className="range-axis m" aria-hidden="true">
        {[0, .25, .5, .75, 1].map((v) => <span key={v}>{max * v}</span>)}
      </div>
      {rows.map(([name, ...values]) => (
        <div className="range-group" key={name}>
          <strong>{name}</strong>
          {values.map((value, j) => (
            <div className="range-line m" key={series[j]}>
              <span>{series[j]}</span>
              <div className="range-track" aria-hidden="true">
                {value && <i style={{
                  left: value[0] / max * 100 + '%',
                  width: ((value[1] || value[0]) - value[0]) / max * 100 + '%',
                }} />}
              </div>
              <span>{value ? (data.approximate?.[name] === series[j] ? '≈ ' : '') + value.join('–') + ' ' + unit : 'Unreported'}</span>
            </div>
          ))}
        </div>
      ))}
      <figcaption className="m">{note}</figcaption>
    </figure>
  );
}

function StageComparison({ data }) {
  return (
    <figure className="stages" data-columns={data.columns}>
      <figcaption className="m">{data.label}{data.unit && ' (' + data.unit + ')'}</figcaption>
      <ol>
        {data.values.map(([stage, value]) => (
          <li key={stage}>
            <span>{stage}</span>
            <strong>{value} {data.unit}</strong>
            {data.max && <div aria-hidden="true"><i style={{ width: value / data.max * 100 + '%' }} /></div>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function SourceLink({ link }) {
  return (
    <a className="study-link" href={link.href} target="_blank" rel="noopener noreferrer">
      {link.github && (
        <svg viewBox="0 0 16 16" width="30" height="30" fill="currentColor" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
        </svg>
      )}
      <span>
        <strong>{link.name}</strong>
        {link.description && <span>{link.description}</span>}
        {link.access && <span className="m">{link.access}</span>}
      </span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function CaseStudy({ project, data }) {
  const [photo, setPhoto] = useState(null);
  const showLeadImage = !data.hideLeadImage && !data.sections.some((block) => block.image === 0);
  function figure(index, videoIndex) {
    const video = data.videos?.[videoIndex];
    if (video) return (
      <figure className="study-photo study-video">
        <VideoPlayer video={video} />
        <figcaption className="m">{video.caption}</figcaption>
      </figure>
    );
    const image = data.images?.[index];
    if (!image) return null;
    return (
      <figure className="study-photo" style={{ maxWidth: image.maxWidth || image.width }}>
        <button onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setPhoto(index);
        }} aria-label={'Enlarge ' + image.alt}>
          <img {...{ src: image.src, width: image.width, height: image.height, alt: image.alt }}
            loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
          <span aria-hidden="true">⤢</span>
        </button>
        <figcaption className="m">{image.caption}</figcaption>
      </figure>
    );
  }
  return (
    <>
      <header className={data.overview ? 'study-wide' : undefined}>
        <div className="study-meta m">{project.date} · {data.context}</div>
        {data.overview && <h2>{project.name}</h2>}
        <div className={data.fullWidthLead ? 'study-full' : showLeadImage ? 'study-lead' : undefined}>
          <div>
            {!data.overview && <h2>{project.name}</h2>}
            <p className="study-deck">{data.description}</p>
            <p>{data.intro}</p>
            {data.overview && <p>{data.overview}</p>}
            {data.collaborator && <p className="m">With {data.collaborator}</p>}
          </div>
          {showLeadImage && figure(0)}
        </div>
        {data.technologies?.length > 0 && <ul className="study-tags m">
          {[...data.technologies, ...(data.skills || []).slice(0, 4)].map((name) => <li key={name}>{name}</li>)}
        </ul>}
        {data.skills?.length > 4 && <details className="m study-skills">
          <summary>More engineering skills</summary>
          <p>{data.skills.slice(4).join(' · ')}</p>
        </details>}
        {data.primaryLink && <SourceLink link={data.primaryLink} />}
      </header>
      {data.sections.map((block) => (
        <section className="study-section" key={block.heading}>
          <div className={block.fullWidth ? 'study-full' : (block.image != null || block.video != null) ? 'study-split' : ''}>
            <div>
              {block.kicker && <div className="study-meta m">{block.kicker}</div>}
              <h3>{block.heading}</h3>
              {block.paragraphs?.map((text) => <p key={text}>{text}</p>)}
            </div>
            {figure(block.image, block.video)}
          </div>
          {block.steps && <ol className="study-steps m" style={{ '--steps': block.steps.length }}>
            {block.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>}
          {block.comparison && <RangeComparison data={block.comparison} />}
          {block.sequence && <StageComparison data={block.sequence} />}
          {block.experiment && <Experiment {...block.experiment} />}
          {block.after && <p>{block.after}</p>}
          {(block.followingImage ?? block.report) != null && (
            <div className="mt-6">{figure(block.followingImage ?? block.report)}</div>
          )}
          {block.examples && <StudyExampleExplorer examples={block.examples} />}
          {block.quality && <StudyQualityComparison metrics={block.quality} />}
          {block.retrievalWalkthrough && <RagEvidenceWalkthrough />}
          {block.supplement && <details className="study-extra">
            <summary className="m">{block.supplement.label}</summary>
            {block.supplement.text && <p>{block.supplement.text}</p>}
            {block.supplement.excerpt && <blockquote className="m">{block.supplement.excerpt}</blockquote>}
            {figure(block.supplement.image)}
          </details>}
        </section>
      ))}
      {data.links?.map((link) => <SourceLink key={link.href} link={link} />)}
      {photo !== null && <ImageViewer images={data.images} initial={photo} dismiss={() => setPhoto(null)} />}
    </>
  );
}

function ProjectDetails({ i, onClose, navigate, order }) {
  const project = PROJECTS[i];
  const current = order.indexOf(i);
  useEffect(() => {
    const f = FEATURED_PROJECT_INDICES.indexOf(i);
    sceneState.lock = f >= 0 ? f : null;
    return () => { sceneState.lock = null; };
  }, [i]);

  return (
    <Modal label={project.name} onClose={onClose} study>
      <article className="hud study" key={i}>
        {project.caseStudy ? <CaseStudy project={project} data={project.caseStudy} /> : (
          <div className="study-split">
            <div>
              <div className="m">{project.date}</div>
              <h2>{project.name}</h2>
              <ul className="study-tags m" aria-label="Technologies">
                {project.tools.split(',').map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              {project.study.map(([heading, paragraph], index) => (
                <React.Fragment key={index}>
                  {heading && <h3>{heading}</h3>}
                  <p>{paragraph}</p>
                </React.Fragment>
              ))}
              {project.metrics.length > 0 && <dl className="m mt-5">
                {project.metrics.map(([label, value]) => (
                  <div key={label} className="flex flex-wrap justify-between gap-2">
                    <dt>{label}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>}
            </div>
            <ProjectIllustration i={i} />
          </div>
        )}
        <nav aria-label="Project navigation" className="study-nav">
          {[-1, 1].map((step) => {
            const id = order[(current + step + order.length) % order.length];
            return (
              <button key={step} onClick={() => navigate(id)}>
                <span className="m">{step === -1 ? '← Previous project' : 'Next project →'}</span>
                {PROJECTS[id].name}
              </button>
            );
          })}
        </nav>
      </article>
    </Modal>
  );
}
