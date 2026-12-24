// Native modal keeps the background inert and returns focus to the opening figure.
function ImageViewer({ images, initial, dismiss }) {
  const dialog = useRef(null), stage = useRef(null), gesture = useRef(null);
  const [index, setIndex] = useState(initial);
  const [zoom, setZoom] = useState(false);
  const image = images[index];
  const move = (step) => {
    setIndex((n) => (n + step + images.length) % images.length);
    setZoom(false);
  };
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
  React.useLayoutEffect(() => {
    const box = stage.current;
    box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    box.scrollTop = (box.scrollHeight - box.clientHeight) / 2;
  }, [zoom, index]);

  function keys(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      dismiss();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    } else if (['+', '=', '-'].includes(e.key)) setZoom(e.key !== '-');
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
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? 'Fit' : 'Zoom'}</button>
        <button aria-label="Close image" onClick={dismiss}>Close ×</button>
      </div>
      <div ref={stage} className={'photo-stage' + (zoom ? ' enlarged' : '')}
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          const el = e.currentTarget;
          el.setPointerCapture(e.pointerId);
          gesture.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
        }}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (!g || !zoom || !e.isPrimary) return;
          e.currentTarget.scrollLeft = g.left + g.x - e.clientX;
          e.currentTarget.scrollTop = g.top + g.y - e.clientY;
        }}
        onPointerCancel={() => { gesture.current = null; }}
        onPointerUp={(e) => {
          const g = gesture.current;
          if (!g || !e.isPrimary) return;
          gesture.current = null;
          const dx = e.clientX - g.x, dy = e.clientY - g.y;
          if (Math.hypot(dx, dy) < 7) setZoom(!zoom);
          else if (!zoom && Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}>
        <img draggable={false} src={image.src} alt={image.alt} width={image.width} height={image.height} />
      </div>
      <p className="m">{image.caption}</p>
    </dialog>
  );
}
