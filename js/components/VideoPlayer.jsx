function VideoPlayer({ video }) {
  const player = useRef(), media = useRef(), timer = useRef(), expand = useRef();
  const [playing, setPlaying] = useState(false);
  const [idle, setIdle] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(video.duration || 0);
  const [mode, setMode] = useState('inline');
  const [error, setError] = useState(false);
  const large = mode !== 'inline';

  function clock(seconds) {
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  }

  function reveal() {
    clearTimeout(timer.current);
    setIdle(false);
    if (!media.current.paused) timer.current = setTimeout(() => setIdle(true), 2400);
  }

  React.useLayoutEffect(() => {
    const el = media.current, box = player.current;
    function changed() {
      if (document.fullscreenElement === box) setMode('fullscreen');
      else if (!document.fullscreenElement) setMode('inline');
      reveal();
    }
    document.addEventListener('fullscreenchange', changed);
    return () => {
      document.removeEventListener('fullscreenchange', changed);
      clearTimeout(timer.current);
      el.pause();
    };
  }, []);

  React.useLayoutEffect(() => {
    if (!large) return;
    const control = expand.current;
    const modal = control.closest('[role="dialog"]');
    const top = modal?.scrollTop;
    control.focus({ preventScroll: true });
    return () => {
      if (modal) modal.scrollTop = top;
      control.focus({ preventScroll: true });
    };
  }, [large]);

  async function toggleSize() {
    reveal();
    if (mode === 'expanded') return setMode('inline');
    if (document.fullscreenElement === player.current) return document.exitFullscreen();
    if (document.fullscreenEnabled && player.current.requestFullscreen) {
      try {
        await player.current.requestFullscreen();
        return;
      } catch {
        // Embedded browsers can deny fullscreen even when the API is present.
      }
    }
    setMode('expanded');
  }

  function toggle() {
    const el = media.current;
    if (!el.paused) return el.pause();
    setError(false);
    el.play().catch((err) => { if (err.name !== 'AbortError') setError(true); });
  }

  function seek(seconds) {
    const el = media.current;
    const target = Math.min(duration, Math.max(0, seconds));
    if (!el.readyState && el.networkState === 1) el.load();
    el.currentTime = target;
    setTime(target);
    reveal();
  }

  function keys(e) {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    reveal();
    if (e.key === 'Escape' && large) toggleSize();
    else if (e.key === 'Tab' && large) {
      const controls = player.current.querySelectorAll('.film-tools button, input');
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && e.target === first) last.focus();
      else if (!e.shiftKey && e.target === last) first.focus();
      else return;
    } else if (e.key.toLowerCase() === 'f') toggleSize();
    else if (e.key.toLowerCase() === 'k' || (e.key === ' ' && e.target.tagName !== 'BUTTON')) toggle();
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') seek(time + (e.key === 'ArrowRight' ? 5 : -5));
    else return;
    e.preventDefault();
    e.stopPropagation();
  }

  return (
    <div style={{ aspectRatio: video.width + ' / ' + video.height }}>
      <div ref={player} role="group" aria-label={video.title}
        className={'film m film-' + mode + (playing && idle ? ' idle' : '')}
        onKeyDown={keys} onPointerMove={reveal} onPointerDown={reveal} onFocus={reveal}>
        <video ref={media} playsInline preload="none" src={video.src} poster={video.poster}
          width={video.width} height={video.height} aria-label={video.title}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onPlay={(e) => {
            player.current.closest('article')?.querySelectorAll('video').forEach((other) => {
              if (other !== e.currentTarget) other.pause();
            });
            setPlaying(true);
            reveal();
          }}
          onPause={() => { setPlaying(false); reveal(); }}
          onError={() => setError(true)} />
        <button className="film-surface" tabIndex={-1} aria-label={playing ? 'Show controls' : 'Play ' + video.title}
          onClick={() => playing ? reveal() : toggle()}>
          {!playing && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
        </button>
        {error && <div role="alert">Video unavailable</div>}
        <div className="film-tools">
          <button aria-label={playing ? 'Pause' : 'Play'} onClick={toggle} aria-keyshortcuts="K">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4v16l13-8z'} />
            </svg>
          </button>
          <input aria-label="Seek" type="range" min="0" step="0.1" max={duration} value={time}
            disabled={!duration} onChange={(e) => seek(+e.target.value)}
            aria-valuetext={clock(time) + ' of ' + clock(duration)}
            style={{ '--played': (duration ? time / duration * 100 : 0) + '%' }} />
          <span>{clock(time)} / {duration ? clock(duration) : '--:--'}</span>
          <button ref={expand} aria-label={large ? 'Exit fullscreen' : 'Fullscreen'} aria-keyshortcuts="F" onClick={toggleSize}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="none" stroke="currentColor" strokeWidth="2"
                d={large ? 'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6' : 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5'} />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
