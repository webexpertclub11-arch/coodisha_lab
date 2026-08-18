import React, { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';

export default function RobotScene() {
  const containerRef = useRef(null);
  const isInView = useRef(true);

  useEffect(() => {
    // Skip mouse tracking entirely on touch-only devices (mobile/tablet)
    // This is a big performance win — no pointless event dispatch on touch screens
    const isTouchOnly = window.matchMedia('(hover: none)').matches;
    if (isTouchOnly) return;

    const observer = new IntersectionObserver(
      ([entry]) => { isInView.current = entry.isIntersecting; },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    let ticking = false;
    let lastX = -1;
    let lastY = -1;

    const handleMouseMove = (e) => {
      if (!isInView.current || !containerRef.current) return;

      // Skip if mouse barely moved — reduce redundant dispatches
      if (Math.abs(e.clientX - lastX) < 2 && Math.abs(e.clientY - lastY) < 2) return;
      lastX = e.clientX;
      lastY = e.clientY;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const canvas = containerRef.current?.querySelector('canvas');
          if (canvas) {
            const rect = canvas.getBoundingClientRect();
            const isOutside =
              lastX < rect.left || lastX > rect.right ||
              lastY < rect.top || lastY > rect.bottom;

            if (isOutside) {
              canvas.dispatchEvent(new PointerEvent('pointermove', {
                bubbles: true,
                cancelable: true,
                clientX: lastX,
                clientY: lastY,
                pointerId: 1,
                pointerType: 'mouse',
              }));
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="spline-wrapper"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        // CSS containment: tells browser layout/paint inside won't affect outside
        contain: 'layout paint',
      }}
    >
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          top: '-70px',
          left: 0,
          width: '100%',
          height: 'calc(100% + 140px)',
          mixBlendMode: 'multiply',  /* Makes Spline's white bg invisible — robot appears to float */
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      >
        <Spline scene="https://prod.spline.design/1wED4EwJjC6kSzNK/scene.splinecode" />
      </div>
    </div>
  );
}
