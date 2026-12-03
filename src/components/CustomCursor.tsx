import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const trailingPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);
  const isVisibleRef = useRef(false);

  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'view' | 'click'>('default');
  const [cursorText, setCursorText] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    document.body.classList.add('custom-cursor-active');

    const tick = () => {
      const dx = targetPos.current.x - trailingPos.current.x;
      const dy = targetPos.current.y - trailingPos.current.y;

      trailingPos.current.x += dx * 0.22;
      trailingPos.current.y += dy * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId.current = requestAnimationFrame(tick);
      } else {
        rafId.current = null;
      }
    };

    const scheduleTick = () => {
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      if (!isVisibleRef.current) {
        trailingPos.current.x = e.clientX;
        trailingPos.current.y = e.clientY;
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      scheduleTick();

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      const interactiveTarget = target.closest('button, a, [role="button"], input, textarea, select, .cursor-pointer');

      if (cursorTarget) {
        const customState = cursorTarget.getAttribute('data-cursor');
        const customText = cursorTarget.getAttribute('data-cursor-text') || '';
        if (customState === 'view') {
          setCursorState((prev) => (prev === 'view' ? prev : 'view'));
          setCursorText((prev) => (prev === (customText || 'VIEW') ? prev : customText || 'VIEW'));
        } else if (customState === 'explore') {
          setCursorState((prev) => (prev === 'view' ? prev : 'view'));
          setCursorText((prev) => (prev === (customText || 'EXPLORE') ? prev : customText || 'EXPLORE'));
        } else {
          setCursorState((prev) => (prev === 'hover' ? prev : 'hover'));
          setCursorText((prev) => (prev === '' ? prev : ''));
        }
      } else if (interactiveTarget) {
        setCursorState((prev) => (prev === 'hover' ? prev : 'hover'));
        setCursorText((prev) => (prev === '' ? prev : ''));
      } else {
        setCursorState((prev) => (prev === 'default' ? prev : 'default'));
        setCursorText((prev) => (prev === '' ? prev : ''));
      }
    };

    const handleMouseDown = () => setCursorState((prev) => (prev === 'view' ? 'view' : 'click'));
    const handleMouseUp = () => setCursorState('default');
    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-[#034A46] border border-white/60 shadow-[0_0_10px_rgba(3,74,70,0.8)] will-change-transform"
        style={{
          width: '8px',
          height: '8px',
          transform: `translate3d(${targetPos.current.x}px, ${targetPos.current.y}px, 0) translate(-50%, -50%)`,
          opacity: cursorState === 'view' ? 0 : 1,
        }}
      />

      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full flex items-center justify-center font-bold tracking-wider text-xs uppercase font-montserrat transition-[width,height,background-color,border-color,opacity] duration-200 ease-out will-change-transform ${
          cursorState === 'view'
            ? 'bg-[#034A46] text-white border-2 border-emerald-400 shadow-[0_0_20px_rgba(3,74,70,0.75)] opacity-100'
            : cursorState === 'hover'
            ? 'bg-[#034A46]/20 border border-[#034A46] shadow-[0_0_16px_rgba(3,74,70,0.35)]'
            : cursorState === 'click'
            ? 'bg-[#034A46]/40 border border-[#034A46]'
            : 'border border-[#034A46]/60 bg-[#034A46]/5'
        }`}
        style={{
          width: cursorState === 'view' ? '68px' : cursorState === 'hover' ? '44px' : cursorState === 'click' ? '28px' : '36px',
          height: cursorState === 'view' ? '68px' : cursorState === 'hover' ? '44px' : cursorState === 'click' ? '28px' : '36px',
          transform: `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {cursorState === 'view' && (
          <span className="text-[11px] font-extrabold tracking-widest">
            {cursorText || 'VIEW'}
          </span>
        )}
      </div>
    </>
  );
};
