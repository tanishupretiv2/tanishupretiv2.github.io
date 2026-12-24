function Experiment({ kind, file }) {
  const [data, setData] = useState();
  useEffect(() => {
    const controller = new AbortController();
    fetch(file, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then(setData)
      .catch(() => { if (!controller.signal.aborted) setData(null); });
    return () => controller.abort();
  }, [file]);

  if (!data) return <div className="m mt-6" role="status">
    {data === null ? 'Measurements unavailable.' : 'Loading measurements…'}
  </div>;
  if (kind === 'calibration') return <Calibration data={data.service_curve} />;
  if (kind === 'trace') return <WorkloadTrace series={data.series} />;
  return <PolicyComparison machine={data.computer1} />;
}

function Calibration({ data }) {
  return (
    <details className="study-extra m">
      <summary>Explore M1 Pro throughput by worker count</summary>
      <ol className="calibration">
        {data.map(({ workers, throughput_fps: fps }) => (
          <li key={workers}>
            <span>{workers} {workers === 1 ? 'worker' : 'workers'}</span>
            <i style={{ width: fps / 55 * 100 + '%' }} />
            <span>{fps.toFixed(2)} FPS</span>
          </li>
        ))}
      </ol>
    </details>
  );
}

function Plot({ xTicks, yTicks, xTitle, yTitle, children }) {
  const position = (value, ticks) => (value - ticks[0]) / (ticks[ticks.length - 1] - ticks[0]) * 100 + '%';
  return (
    <div className="experiment-plot m">
      <div>{yTitle}</div>
      <div className="plot-area">
        {yTicks.map((n) => <div key={n} className="grid-line" style={{ bottom: position(n, yTicks) }}>
          <span>{n}</span>
        </div>)}
        {xTicks.map((n) => <span className="tick" key={n} style={{ left: position(n, xTicks) }}>{n}</span>)}
        {children}
      </div>
      <div className="text-center">{xTitle}</div>
    </div>
  );
}

function WorkloadTrace({ series }) {
  const [time, setTime] = useState(40);
  const [visible, setVisible] = useState([true, true, true]);
  const labels = ['Incoming demand', 'Dueling DQN capacity', 'Quadratic DQN capacity'];
  const paths = React.useMemo(() => series.map(({ points }) =>
    points.map(([x, y], i) => i ? 'H' + x + 'V' + (50 - y) : 'M' + x + ' ' + (50 - y)).join('')
  ), [series]);
  // At a step boundary the last sample at the same timestamp is the new level.
  const values = series.map(({ points }) => points.findLast(([t]) => t <= time)[1]);
  function inspect(e) {
    const box = e.currentTarget.getBoundingClientRect();
    setTime(Math.round(300 * Math.max(0, Math.min(1, (e.clientX - box.left) / box.width))));
  }
  return (
    <figure className="experiment trace">
      <div className="trace-key m">
        {labels.map((name, i) => (
          <button key={name} aria-pressed={visible[i]} style={{ color: 'var(--line' + i + ')' }}
            onClick={() => setVisible(visible.map((v, j) => j === i ? !v : v))}>
            <span>{name}</span><b>{visible[i] ? values[i].toFixed(2) + ' FPS' : 'Hidden'}</b>
          </button>
        ))}
      </div>
      <Plot xTicks={[0,60,120,180,240,300]} yTicks={[0,10,20,30,40,50]}
        xTitle="Elapsed time (s)" yTitle="Demand and capacity (FPS)">
        <svg aria-hidden="true" viewBox="0 0 300 50" preserveAspectRatio="none">
          {paths.map((path, i) => visible[i] && <path key={i} d={path} fill="none"
            stroke={'var(--line' + i + ')'} vectorEffect="non-scaling-stroke"
            strokeWidth={i === 0 ? 3 : 2} strokeDasharray={['', '8 4', '2 3'][i]} />)}
        </svg>
        <span className="trace-time" style={{ left: time / 3 + '%' }}>
          <b>{time} s</b>
        </span>
        <input aria-label="Inspect elapsed seconds" type="range" min="0" max="300" value={time}
          aria-valuetext={time + ' seconds. ' + labels.map((n,i) => n + ' ' + values[i].toFixed(2) + ' FPS').join(', ')}
          onChange={(e) => setTime(+e.target.value)} onPointerDown={inspect}
          onPointerMove={(e) => { if (e.pointerType === 'mouse' || e.buttons) inspect(e); }} />
      </Plot>
      <figcaption className="m">Select a series to hide it. Drag across the trace or use the arrow keys to inspect each second. Capacity estimates how many frames the ready workers can serve. Actual completions can be lower.</figcaption>
    </figure>
  );
}

function PolicyComparison({ machine }) {
  const [selected, setSelected] = useState(7);
  const rows = machine.rows;
  const [name, rate, seconds] = rows[selected];
  const highlights = ['Ray Serve autoscaler', '3-step DQN', 'Dueling 3-step DQN'];
  const color = (policy) => ['#b7c3cc', 'var(--line0)', 'var(--line1)', 'var(--line2)'][highlights.indexOf(policy) + 1];
  return (
    <figure className="experiment policies">
      <div className="m">Computer 1 · {machine.hardware} · {machine.peakFps} FPS peak demand</div>
      <div className="policy-key m">
        {highlights.map((label) => <button key={label} style={{ color: color(label) }}
          onClick={() => setSelected(rows.findIndex(([n]) => n === label))}>{label}</button>)}
      </div>
      <Plot xTicks={[1100,1350,1600,1850]} yTicks={[65,70,75,80,85,90,95,100]}
        xTitle="Mean worker-seconds per 300 s workload" yTitle="On-time completion (%)">
        {rows.map(([policy, pct, cost], i) => (
          <button key={policy} className={'policy-point' + (highlights.includes(policy) ? ' highlight' : '')}
            aria-pressed={selected === i}
            aria-label={policy + ', ' + pct.toFixed(2) + '% on time, ' + cost + ' worker-seconds'}
            style={{ left: (cost - 1100) / 750 * 100 + '%', bottom: (pct - 65) / 35 * 100 + '%', color: color(policy) }}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setSelected(i); }}
            onFocus={() => setSelected(i)} onClick={() => setSelected(i)} />
        ))}
      </Plot>
      <div className="policy-readout m">
        <select aria-label="Inspect a scaling policy" value={selected} onChange={(e) => setSelected(+e.target.value)}>
          {rows.map(([policy], i) => <option key={policy} value={i}>{policy}</option>)}
        </select>
        <output style={{ color: color(name) }}>
          <span>{rate.toFixed(2)}% on time</span> <span>{seconds.toFixed(1)} worker-seconds</span>
        </output>
      </div>
      <figcaption className="m">Upper left favors more on-time frames with less worker time. Completion is weighted by arriving frames. Worker time includes startup. Use the list to inspect overlapping policies, including 3-step DQN and Two-DQN.</figcaption>
    </figure>
  );
}
