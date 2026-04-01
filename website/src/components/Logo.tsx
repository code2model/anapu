import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface LogoProps {
  variant?: 'primary' | 'icon' | 'mono' | 'inverted';
  className?: string;
  animate?: boolean;
}

export default function Logo({ variant = 'primary', className = '', animate = true }: LogoProps) {
  const logoRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    if (!animate || !logoRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Professional Entrance
      gsap.from(logoRef.current, {
        duration: 1.2,
        opacity: 0,
        y: 10,
        ease: "power3.out"
      });

      // 2. Subtle Sparkle Loop (Very professional)
      gsap.to("#logo-accent", {
        opacity: 0.4,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, logoRef);

    return () => ctx.revert();
  }, [animate, variant]);

  const primaryColor = "#3b82f6"; // Cinematic Neon Blue

  if (variant === 'icon') {
    return (
      <svg ref={logoRef} width="40" height="40" viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="24" fill={primaryColor} />
        <path d="M50 25L75 75H25L50 25Z" fill="white" fillOpacity="0.2" />
        <path d="M50 35L65 70H35L50 35Z" fill="white" />
        <circle id="logo-accent" cx="50" cy="58" r="4" fill="white" className="shadow-[0_0_10px_white]" />
      </svg>
    );
  }

  return (
    <svg ref={logoRef} width="140" height="40" viewBox="0 0 140 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(0, 2)">
        <rect width="36" height="36" rx="10" fill={primaryColor} />
        <path d="M18 8L28 28H8L18 8Z" fill="white" fillOpacity="0.2" />
        <path d="M18 12L24 26H12L18 12Z" fill="white" />
        <circle id="logo-accent" cx="18" cy="22" r="2" fill="white" />
      </g>
      <text 
        x="48" 
        y="29" 
        fill={variant === 'inverted' ? 'white' : variant === 'mono' ? '#475569' : '#ffffff'} 
        style={{ 
          fontSize: '26px', 
          fontWeight: 900, 
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '-0.05em',
          textTransform: 'lowercase'
        }}
      >
        anapu
      </text>
    </svg>
  );
}
