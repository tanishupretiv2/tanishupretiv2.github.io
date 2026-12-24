// Shared overlay, with the existing open and close transitions.

function Modal({ label, onClose, children, study = false }) {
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
  React.useLayoutEffect(() => {
    const prev = document.activeElement,
      k = (e) => {
        if (e.defaultPrevented || ref.current.querySelector('dialog[open]')) return;
        if (e.key === 'Escape') shut();
        if (e.key !== 'Tab') return;
        const items = [...ref.current.querySelectorAll('button, summary, a[href]')]
          .filter((el) => el.getClientRects().length);
        if (e.shiftKey && [items[0], ref.current].includes(document.activeElement)) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) {
          e.preventDefault();
          items[0].focus();
        }
      };
    const background = [...ref.current.parentElement.children].filter(
      (el) => el !== ref.current && !el.inert && el.getAttribute('role') !== 'dialog',
    );
    const overflow = document.body.style.overflow;
    background.forEach((el) => { el.inert = true; });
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
      background.forEach((el) => { el.inert = false; });
      document.body.style.overflow = overflow;
      if (prev?.isConnected) prev.focus({ preventScroll: true });
    };
  }, []);
  React.useLayoutEffect(() => {
    if (!study) return;
    ref.current.scrollTop = 0;
    ref.current.querySelector('.study-close button').focus({ preventScroll: true });
  }, [label, study]);
  return (
    <div
      ref={ref}
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#050506]/70 px-4 pb-8"
      style={study ? { scrollPaddingTop: 76 } : { paddingTop: 'calc(1rem + env(safe-area-inset-top,0px))' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={study ? "study-close" : "flex justify-end mb-3"}>
          {study && <span className="m truncate" aria-live="polite">{label}</span>}
          <button onClick={shut} className="btn hud m">
            Close (Esc)
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
