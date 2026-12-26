import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'fade-in';
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  once?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 450,
  className = '',
  threshold = 0.01,
  once = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: '120px 0px 120px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  const getInitialStyle = () => {
    switch (animation) {
      case 'fade-up':
        return 'opacity-0 translate-y-5 sm:translate-y-7';
      case 'fade-down':
        return 'opacity-0 -translate-y-5 sm:-translate-y-7';
      case 'fade-left':
        return 'opacity-0 translate-x-6 sm:translate-x-8';
      case 'fade-right':
        return 'opacity-0 -translate-x-6 sm:-translate-x-8';
      case 'zoom-in':
        return 'opacity-0 scale-95';
      case 'fade-in':
      default:
        return 'opacity-0';
    }
  };

  return (
    <div
      ref={elementRef}
      style={{
        transitionDuration: `${Math.min(duration, 450)}ms`,
        transitionDelay: `${Math.min(delay, 120)}ms`,
      }}
      className={`transition-[opacity,transform] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible
          ? 'opacity-100 translate-y-0 translate-x-0 scale-100'
          : getInitialStyle()
      } ${className}`}
    >
      {children}
    </div>
  );
};
