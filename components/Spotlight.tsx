import React, { useEffect, useState, useRef } from 'react';

const Spotlight: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const requestRef = useRef<number | null>(null);
  
  // Smooth cursor trailing effect
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [targetPos, setTargetPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (window.innerWidth <= 768) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setTargetPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animation loop for smooth trailing cursor
  useEffect(() => {
    if (isMobile) return;

    const updateCursor = () => {
      setCursorPos(prev => ({
        x: prev.x + (targetPos.x - prev.x) * 0.15,
        y: prev.y + (targetPos.y - prev.y) * 0.15
      }));
      requestRef.current = requestAnimationFrame(updateCursor);
    };

    requestRef.current = requestAnimationFrame(updateCursor);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [targetPos, isMobile]);

  if (isMobile) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[40vh] h-[40vh] bg-[var(--accent-from)] opacity-[0.03] blur-[100px] rounded-full animate-float-diag mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[50vh] h-[50vh] bg-[var(--accent-to)] opacity-[0.03] blur-[120px] rounded-full animate-float-rotate mix-blend-screen" />
      </div>
    );
  }

  return (
    <>
      {/* Huge subtle spotlight background following the mouse */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, var(--spotlight-color, rgba(0, 229, 255, 0.04)), transparent 60%)`
        }}
      />
      
      {/* Tiny solid dot for the custom cursor */}
      <div 
        className="pointer-events-none fixed z-[9999] w-2 h-2 rounded-full bg-[var(--accent-from)] shadow-[0_0_10px_var(--accent-from)]"
        style={{ 
          left: position.x - 4, 
          top: position.y - 4,
          opacity: position.x === 0 && position.y === 0 ? 0 : 1 
        }}
      />

      {/* Smooth trailing glow ring */}
      <div 
        className="pointer-events-none fixed z-[9998] w-8 h-8 rounded-full border border-[var(--accent-to)] opacity-40 blur-[1px]"
        style={{ 
          left: cursorPos.x - 16, 
          top: cursorPos.y - 16,
          transform: `scale(${Math.min(1.5, Math.max(1, 1 + (Math.abs(targetPos.x - cursorPos.x) + Math.abs(targetPos.y - cursorPos.y)) * 0.01))})`,
          transition: 'transform 0.1s linear'
        }}
      />
    </>
  );
};

export default Spotlight;
