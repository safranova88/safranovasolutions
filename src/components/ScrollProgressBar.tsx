import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[70] bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-secondary via-brand-cyan to-secondary-container transition-all duration-150 ease-out shadow-[0_0_10px_rgba(0,81,213,0.5)]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};
