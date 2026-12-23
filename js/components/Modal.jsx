// Shared overlay, with the existing open and close transitions.

function Modal({ label, onClose, children }) {
  const ref = useRef(),
    busy = useRef(false);
  const shut = () => {
    if (busy.current) return;
    busy.current = true;
    if (prefersReducedMotion) return onClose();
    ref.current.animate(
      [{ clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }],
      { duration: 320, easing: 'ease-in', fill: 'forwards' },
    ).onfinish = onClose;
  };
  useEffect(() => {
    const prev = document.activeElement,
      k = (e) => e.key === 'Escape' && shut();
    addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    ref.current.focus();
    if (!prefersReducedMotion)
      ref.current.animate(
        [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(150% at 50% 50%)' }],
        { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' },
      );
    return () => {
      removeEventListener('keydown', k);
      document.body.style.overflow = '';
      prev && prev.focus({ preventScroll: true });
    };
  }, []);
  return (
    <div
      ref={ref}
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#050506]/70 px-4 pb-8"
      style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top,0px))' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-end mb-3">
          <button onClick={shut} className="btn hud m">
            Close (Esc)
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
