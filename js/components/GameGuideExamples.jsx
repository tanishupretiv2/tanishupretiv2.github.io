function StudyExampleExplorer({ examples }) {
  const [selected, setSelected] = React.useState(0);
  const [evidenceOpen, setEvidenceOpen] = React.useState(true);
  const example = examples[selected];

  return (
    <div className="my-8 overflow-hidden rounded-lg border border-[#34383e] bg-[#0c1012]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34383e] px-4 py-3 sm:px-6">
        <strong>Try an example</strong>
        <span className="m text-[#b7c3cc]">Stored responses · Stardew Valley 1.6.15</span>
      </div>
      <div className="flex flex-wrap gap-2 px-4 pt-4 sm:px-6" aria-label="Example questions">
        {examples.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => {
              setSelected(index);
              setEvidenceOpen(true);
            }}
            className={'m rounded-md border px-3 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a9c8f5] ' + (
              selected === index
                ? 'border-[#a9c8f5] bg-[#1d2a36] text-[#d7e6ff]'
                : 'border-[#34383e] text-[#b7c3cc] hover:border-[#a9c8f5]'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid gap-0 px-4 pb-5 pt-5 sm:px-6 lg:grid-cols-[1.35fr_1fr]" aria-live="polite">
        <div className="min-w-0 lg:pr-6">
          <div className="m mb-2 text-[#b7c3cc]">Question</div>
          <h4 className="text-xl font-semibold leading-snug text-[#f4f4f5] sm:text-2xl">
            {example.question}
          </h4>
          <div className="mt-6 flex items-baseline justify-between gap-3">
            <span className="m text-[#b7c3cc]">Response</span>
            <span className={'m ' + (example.status === 'Found' ? 'text-[#82d6c1]' : 'text-[#e4c488]')}>
              {example.status}
            </span>
          </div>
          <p className="text-[16px]">
            {example.answer}
            {example.source && (
              <button
                type="button"
                aria-label="Toggle source S1"
                aria-expanded={evidenceOpen}
                className="m ml-2 inline-block rounded border border-[#47685f] px-1.5 py-0.5 text-[#82d6c1] focus-visible:outline focus-visible:outline-2"
                onClick={() => setEvidenceOpen(!evidenceOpen)}
              >
                S1
              </button>
            )}
          </p>
        </div>
        <div className="mt-6 min-w-0 border-t border-[#34383e] pt-5 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          {example.source ? (
            <>
              <button
                type="button"
                aria-expanded={evidenceOpen}
                onClick={() => setEvidenceOpen(!evidenceOpen)}
                className="m flex w-full items-center justify-between gap-2 text-left text-[#82d6c1] focus-visible:outline focus-visible:outline-2"
              >
                <span>Retrieved source [S1]</span>
                <span aria-hidden="true">{evidenceOpen ? '−' : '+'}</span>
              </button>
              {evidenceOpen && (
                <div className="mt-4">
                  <a
                    href={example.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#a9c8f5] hover:underline"
                  >
                    {example.source.name} ↗
                  </a>
                  <dl className="mt-3">
                    {example.source.facts.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-3 border-b border-[#34383e] py-2 text-sm">
                        <dt className="text-[#b7c3cc]">{label}</dt>
                        <dd className="text-right text-[#f4f4f5]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="m mt-4 break-all text-[#b7c3cc]">{example.source.record}</div>
                </div>
              )}
            </>
          ) : example.missing ? (
            <>
              <div className="m text-[#e4c488]">Additional information required</div>
              <ul className="mt-3 space-y-2">
                {example.missing.map((field) => <li key={field} className="border-b border-[#34383e] pb-2">{field}</li>)}
              </ul>
            </>
          ) : (
            <div className="m text-[#b7c3cc]">No supporting record was found.</div>
          )}
        </div>
      </div>
      <div className="m border-t border-[#34383e] px-4 py-3 text-[#b7c3cc] sm:px-6">
        Examples from the project's offline, deterministic answer path. Not live model inference.
      </div>
    </div>
  );
}

function StudyQualityComparison({ metrics }) {
  const series = [
    ['baseline', 'Without retrieval', '#697785'],
    ['grounded', 'With retrieval', '#82d6c1'],
  ];

  return (
    <figure className="my-8">
      <div className="m mb-6 flex flex-wrap gap-x-6 gap-y-2 text-[#b7c3cc]">
        {series.map(([key, label, color]) => (
          <span key={key} className="inline-flex items-center gap-2">
            <i className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: color }} aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
      {metrics.map(({ label, baseline, grounded }) => (
        <div className="border-t border-[#34383e] py-5" key={label}>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <strong>{label}</strong>
            <span className="m text-[#82d6c1]">+{(grounded - baseline).toFixed(1)} pp</span>
          </div>
          {series.map(([key, name, color]) => {
            const value = key === 'baseline' ? baseline : grounded;
            return (
              <div key={key} className="my-2 grid grid-cols-[minmax(0,1fr)_4.5rem] items-center gap-3">
                <div
                  className="h-3 overflow-hidden rounded-sm bg-[#252a30]"
                  role="img"
                  aria-label={name + ': ' + value.toFixed(1) + '%'}
                >
                  <div className="h-full rounded-sm" style={{ width: value + '%', background: color }} />
                </div>
                <span className="m text-right" style={{ color }}>{value.toFixed(1)}%</span>
              </div>
            );
          })}
        </div>
      ))}
      <figcaption className="m text-[#b7c3cc]">
        Qwen3-4B · 38 held-out Stardew Valley questions · same checkpoint, with and without evidence.
      </figcaption>
    </figure>
  );
}
