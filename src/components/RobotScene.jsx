import React, { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';

export default function RobotScene() {
  const containerRef = useRef(null);
  const isInView = useRef(true);

  // Global mouse tracking proxy for Spline
  useEffect(() => {
    // 1. Only track mouse and dispatch events when the 3D scene is actually visible
    // This entirely eliminates the scrolling lag!
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    let ticking = false;

    const handleMouseMove = (e) => {
      // If we are off-screen, completely pause heavy calculations to save GPU/CPU
      if (!isInView.current || !containerRef.current) return;

      // 2. Throttle event dispatches to 60fps using requestAnimationFrame for buttery smoothness
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const canvas = containerRef.current.querySelector('canvas');
          if (canvas) {
            const rect = canvas.getBoundingClientRect();
            const isOutside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
            
            if (isOutside) {
              const pointerEvent = new PointerEvent('pointermove', {
                bubbles: true,
                cancelable: true,
                clientX: e.clientX,
                clientY: e.clientY,
                pointerId: 1,
                pointerType: 'mouse',
              });
              canvas.dispatchEvent(pointerEvent);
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
    // The Wrapper strictly crops anything outside its bounds
    <div className="spline-wrapper" style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      
      {/* 
        THE CSS CROP HACK: 
        We make the internal Spline container 140px TALLER than the wrapper, and shift it up by 70px.
        This keeps the 3D center perfectly aligned, but pushes the bottom-right corner 
        (where the Spline logo lives) completely outside the visible bounding box!
        Result: No white boxes, no logo, perfect native interactivity!
      */}
      <div 
        ref={containerRef}
        style={{ 
          position: 'absolute', 
          top: '-70px', 
          left: 0, 
          width: '100%', 
          height: 'calc(100% + 140px)', 
          mixBlendMode: 'multiply' 
        }}
      >
        <Spline scene="https://prod.spline.design/1wED4EwJjC6kSzNK/scene.splinecode" />
      </div>
    </div>
  );
}
