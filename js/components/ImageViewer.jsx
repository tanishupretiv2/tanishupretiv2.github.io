function ImageViewer({ images, initial, dismiss }) {
  const dialog = useRef(null), stage = useRef(null), picture = useRef(null);
  const pointers = useRef(new Map()), drag = useRef(null);
  const [index, setIndex] = useState(initial);
  const [zoom, setZoom] = useState(1);
  const image = images[index];
  const move = (step) => setIndex((n) => (n + step + images.length) % images.length);

  React.useLayoutEffect(() => {
    const node = dialog.current;
    const opener = document.activeElement;
    const parent = node.closest('[role="dialog"]');
    const top = parent.scrollTop;
    node.showModal();
    return () => {
      node.close();
      opener?.focus({ preventScroll: true });
      parent.scrollTop = top;
    };
  }, []);

  // Keep the point beneath the cursor or pinch midpoint stationary.
  function resize(scale, x, y) {
    const box = stage.current, img = picture.current;
    const frame = box.getBoundingClientRect(), before = img.getBoundingClientRect();
    const fit = Math.min(1, box.clientWidth / image.width, box.clientHeight / image.height);
    const factor = scale === Infinity ? Math.max(2, 1 / fit) : Math.max(1, Math.min(scale, Math.max(4, 1 / fit)));
    const px = x ?? frame.left + box.clientWidth / 2;
    const py = y ?? frame.top + box.clientHeight / 2;
    const clamp = (n) => Math.min(1, Math.max(0, n));
    const u = clamp((px - before.left) / (before.width || 1));
    const v = clamp((py - before.top) / (before.height || 1));
    img.style.width = image.width * fit * factor + 'px';
    img.style.height = image.height * fit * factor + 'px';
    box.scrollLeft = u * img.offsetWidth - (px - frame.left);
    box.scrollTop = v * img.offsetHeight - (py - frame.top);
    setZoom(factor);
  }

  React.useLayoutEffect(() => {
    const box = stage.current;
    const reset = () => {
      pointers.current.clear();
      drag.current = null;
      resize(1);
    };
    reset();
    const observer = new ResizeObserver(reset);
    observer.observe(box);
    return () => observer.disconnect();
  }, [index]);

  function keys(e) {
    const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') dismiss();
    else if (Object.hasOwn(arrows, e.key)) {
      const [x, y] = arrows[e.key];
      if (zoom > 1 && !e.shiftKey) stage.current.scrollBy(x * 80, y * 80);
      else if (x) move(x);
    } else if (e.key === '+' || e.key === '=') resize(zoom * 1.5);
    else if (e.key === '-') resize(zoom / 1.5);
    else if (e.key === '0') resize(1);
    else return;
    e.preventDefault();
    e.stopPropagation();
  }

  function start(e) {
    if (e.button !== 0 || pointers.current.size >= 2) return;
    const box = stage.current;
    box.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, [e.clientX, e.clientY]);
    const [a, b] = pointers.current.values();
    drag.current = b
      ? { distance: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, zoom }
      : { x: a[0], y: a[1], left: box.scrollLeft, top: box.scrollTop };
  }
  function pan(e) {
    const g = drag.current;
    if (!g || !pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, [e.clientX, e.clientY]);
    const [a, b] = pointers.current.values();
    if (b) {
      const scale = g.zoom * Math.hypot(a[0] - b[0], a[1] - b[1]) / g.distance;
      resize(scale, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    } else if (zoom > 1 && !g.distance) {
      stage.current.scrollLeft = g.left + g.x - e.clientX;
      stage.current.scrollTop = g.top + g.y - e.clientY;
    }
  }
  function end(e) {
    if (!pointers.current.delete(e.pointerId)) return;
    const g = drag.current;
    if (pointers.current.size) return;
    drag.current = null;
    if (!g || g.distance || e.type !== 'pointerup') return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (Math.hypot(dx, dy) < 7) resize(zoom > 1 ? 1 : 2, e.clientX, e.clientY);
    else if (zoom === 1 && Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
  }

  return (
    <dialog className="photo-view" ref={dialog} aria-label="Project images"
      onKeyDown={keys} onCancel={(e) => { e.preventDefault(); dismiss(); }}>
      <div className="photo-tools m">
        <span aria-live="polite">{index + 1} / {images.length}</span>
        {images.length > 1 && <>
          <button aria-label="Previous image" onClick={() => move(-1)}>←</button>
          <button aria-label="Next image" onClick={() => move(1)}>→</button>
        </>}
        <button onClick={() => resize(zoom > 1 ? 1 : Infinity)}>{zoom > 1 ? 'Fit' : 'Zoom'}</button>
        <button aria-label="Close image" onClick={dismiss}>Close ×</button>
      </div>
      <div ref={stage} className={'photo-stage' + (zoom > 1 ? ' enlarged' : '')}
        onPointerDown={start} onPointerMove={pan} onPointerCancel={end} onPointerUp={end}>
        <img ref={picture} draggable={false} src={image.src} alt={image.alt} width={image.width} height={image.height} />
      </div>
      <p className="m">{image.caption}</p>
    </dialog>
  );
}
