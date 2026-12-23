// Project details, sample code and trade-offs.

function ProjectDetails({ i, onClose }) {
  const p = PROJECTS[i],
    f = FEATURED_PROJECT_INDICES.indexOf(i),
    s = FEATURED_PROJECTS[f];
  const [tab, setTab] = useState(s ? 'Code' : 'Details');
  useEffect(() => {
    sceneState.lock = s ? f : null;
    return () => {
      sceneState.lock = null;
    };
  }, []);
  const tabs = ['Details', ...(s ? ['Code', 'Trade-offs'] : [])];
  return (
    <Modal label={p.name} onClose={onClose}>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="hud p-4 self-start">
          <ProjectIllustration i={i} />
          <p className="m mt-2">Illustration, not a project screenshot</p>
          {s && s.shots.map((x) => <img key={x} src={x} alt={p.name} className="w-full mt-3" />)}
        </div>
        <div className="hud p-5 min-w-0">
          <p className="m">{p.date}</p>
          <h2 className="text-3xl font-bold">{p.name}</h2>
          {s && <p className="mt-2">{s.line}</p>}
          <div role="tablist" className="flex gap-5 my-4">
            {tabs.map((x) => (
              <button
                key={x}
                role="tab"
                aria-selected={x === tab}
                onClick={() => setTab(x)}
                className={'u m ' + (x === tab ? 'on' : '')}
              >
                {x}
              </button>
            ))}
          </div>
          {tab === 'Details' && (
            <>
              <p className="m">{p.tools.split(',').join(' · ')}</p>
              {p.metrics.map(([l, v]) => (
                <div key={l} className="flex justify-between gap-3 py-2 border-b border-white/10">
                  <span>{l}</span>
                  <span className="m !text-sky-200">{v}</span>
                </div>
              ))}
            </>
          )}
          {tab === 'Code' && (
            <>
              <p className="m text-amber-200">Sample code, not from the project repository</p>
              <pre className="m mt-2 p-3 bg-black/50 overflow-x-auto">{s.code}</pre>
            </>
          )}
          {tab === 'Trade-offs' && (
            <>
              <p className="m text-amber-200">General to this approach, draft</p>
              {s.trades.map((x) => (
                <p key={x} className="mt-3">
                  {x}
                </p>
              ))}
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
