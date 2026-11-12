import React, { useEffect, useRef } from 'react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface StudioShape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  type: 'viewfinder' | 'waveform-bars' | 'rec-badge' | 'sound-ripple' | 'aperture' | 'timecode' | 'light-mote';
  opacity: number;
  baseOpacity: number;
  phase: number;
  text?: string;
  colorType: 'red' | 'neutral' | 'accent';
}

export const StudioBackgroundAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useThemeLanguage();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse coordinates for subtle interactive reaction
    let mouseX = -9999;
    let mouseY = -9999;
    let targetMouseX = -9999;
    let targetMouseY = -9999;

    // Resize handler
    const updateSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();

    // Responsive shape count: lightweight on mobile, richer on desktop
    const isMobile = width < 768;
    const SHAPE_COUNT = isMobile ? 8 : 16;
    const MOTE_COUNT = isMobile ? 12 : 24;

    const TIMECODE_SAMPLES = ['00:04:18:24', '48 kHz • 24-BIT', 'TRA • CAM A', '4K RAW • 24FPS', 'SHURE SM7B'];

    // Initialize floating studio shapes
    const shapes: StudioShape[] = [];

    const SHAPE_TYPES: StudioShape['type'][] = [
      'viewfinder',
      'waveform-bars',
      'rec-badge',
      'sound-ripple',
      'aperture',
      'timecode',
    ];

    for (let i = 0; i < SHAPE_COUNT; i++) {
      const type = SHAPE_TYPES[i % SHAPE_TYPES.length];
      const isRed = i % 3 === 0;

      shapes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.22 - 0.08, // gentle upward drift
        size: type === 'viewfinder' ? 44 + Math.random() * 20 :
              type === 'aperture' ? 32 + Math.random() * 16 :
              type === 'waveform-bars' ? 32 :
              type === 'sound-ripple' ? 40 + Math.random() * 25 :
              28,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.003,
        type,
        opacity: 0,
        baseOpacity: isRed ? (isDark ? 0.16 : 0.09) : (isDark ? 0.09 : 0.05),
        phase: Math.random() * Math.PI * 2,
        text: type === 'timecode' ? TIMECODE_SAMPLES[i % TIMECODE_SAMPLES.length] : undefined,
        colorType: isRed ? 'red' : 'neutral',
      });
    }

    // Initialize floating light motes / studio dust particles
    for (let i = 0; i < MOTE_COUNT; i++) {
      const isRed = Math.random() < 0.35;
      shapes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.15 - Math.random() * 0.25, // float gently upward
        size: 1.5 + Math.random() * 3,
        rotation: 0,
        vRot: 0,
        type: 'light-mote',
        opacity: 0,
        baseOpacity: isRed ? (isDark ? 0.22 : 0.12) : (isDark ? 0.14 : 0.08),
        phase: Math.random() * Math.PI * 2,
        colorType: isRed ? 'red' : 'neutral',
      });
    }

    // Mouse tracking for subtle organic interaction
    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      targetMouseX = -9999;
      targetMouseY = -9999;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', updateSize);

    let lastTime = performance.now();
    let globalTime = 0;

    // Drawing helpers
    const drawViewfinder = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);
      c.strokeStyle = color;
      c.lineWidth = 1;

      const half = s.size / 2;
      const arm = s.size * 0.28;

      // 4 Corner Brackets
      // Top-Left
      c.beginPath();
      c.moveTo(-half + arm, -half);
      c.lineTo(-half, -half);
      c.lineTo(-half, -half + arm);
      c.stroke();

      // Top-Right
      c.beginPath();
      c.moveTo(half - arm, -half);
      c.lineTo(half, -half);
      c.lineTo(half, -half + arm);
      c.stroke();

      // Bottom-Left
      c.beginPath();
      c.moveTo(-half, half - arm);
      c.lineTo(-half, half);
      c.lineTo(-half + arm, half);
      c.stroke();

      // Bottom-Right
      c.beginPath();
      c.moveTo(half - arm, half);
      c.lineTo(half, half);
      c.lineTo(half, half - arm);
      c.stroke();

      // Center crosshair
      const ch = 3.5;
      c.beginPath();
      c.moveTo(-ch, 0);
      c.lineTo(ch, 0);
      c.moveTo(0, -ch);
      c.lineTo(0, ch);
      c.stroke();

      c.restore();
    };

    const drawWaveformBars = (c: CanvasRenderingContext2D, s: StudioShape, colorRed: string, colorNeutral: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);

      const numBars = 5;
      const barWidth = 2.5;
      const gap = 3;
      const totalWidth = numBars * barWidth + (numBars - 1) * gap;
      const startX = -totalWidth / 2;

      for (let i = 0; i < numBars; i++) {
        // Individual rhythmic frequency modulation
        const wave = Math.sin(globalTime * 2.2 + s.phase + i * 0.9);
        const barHeight = Math.max(4, (s.size * 0.3) + wave * (s.size * 0.35));
        
        c.fillStyle = (i === 3 || i === 4) ? colorRed : colorNeutral;
        
        const bx = startX + i * (barWidth + gap);
        const by = -barHeight / 2;
        
        // Rounded bar
        c.beginPath();
        c.roundRect ? c.roundRect(bx, by, barWidth, barHeight, 1.5) : c.rect(bx, by, barWidth, barHeight);
        c.fill();
      }

      c.restore();
    };

    const drawRecBadge = (c: CanvasRenderingContext2D, s: StudioShape, colorRed: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);

      // Pulsing glow for REC tally
      const pulse = 0.75 + 0.25 * Math.sin(globalTime * 3 + s.phase);
      const dotRadius = 3.5;

      // Outer aura
      const aura = c.createRadialGradient(0, 0, 1, 0, 0, 10);
      aura.addColorStop(0, colorRed);
      aura.addColorStop(1, 'rgba(139, 0, 0, 0)');
      c.fillStyle = aura;
      c.beginPath();
      c.arc(0, 0, 10, 0, Math.PI * 2);
      c.fill();

      // Solid REC Dot
      c.fillStyle = colorRed;
      c.beginPath();
      c.arc(0, 0, dotRadius * pulse, 0, Math.PI * 2);
      c.fill();

      // Text "REC"
      c.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, Monaco, monospace';
      c.fillStyle = colorRed;
      c.textBaseline = 'middle';
      c.fillText('REC', dotRadius + 5, 0);

      c.restore();
    };

    const drawSoundRipple = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.strokeStyle = color;
      c.lineWidth = 0.9;

      const progress = (globalTime * 0.35 + s.phase) % 1;
      const rings = 3;

      for (let r = 0; r < rings; r++) {
        const ringProgress = (progress + r / rings) % 1;
        const currentRadius = ringProgress * (s.size * 0.75);
        const ringAlpha = (1 - ringProgress) * 0.8;

        c.globalAlpha = s.opacity * ringAlpha;
        c.beginPath();
        c.arc(0, 0, Math.max(1, currentRadius), 0, Math.PI * 2);
        c.stroke();
      }

      c.restore();
    };

    const drawAperture = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);
      c.strokeStyle = color;
      c.lineWidth = 1;

      const r = s.size * 0.45;
      const blades = 6;

      // Outer hexagon
      c.beginPath();
      for (let i = 0; i < blades; i++) {
        const angle = (i * Math.PI * 2) / blades;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.stroke();

      // Inner aperture blade lines
      const innerR = r * 0.35;
      for (let i = 0; i < blades; i++) {
        const angle = (i * Math.PI * 2) / blades;
        const nextAngle = ((i + 1.6) * Math.PI * 2) / blades;
        c.beginPath();
        c.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
        c.lineTo(Math.cos(nextAngle) * innerR, Math.sin(nextAngle) * innerR);
        c.stroke();
      }

      c.restore();
    };

    const drawTimecode = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      if (!s.text) return;
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);
      c.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, Monaco, monospace';
      c.fillStyle = color;
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillText(s.text, 0, 0);
      c.restore();
    };

    const drawLightMote = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);

      const rad = s.size * (0.8 + 0.2 * Math.sin(globalTime * 2 + s.phase));
      const grad = c.createRadialGradient(0, 0, 0, 0, 0, rad * 2.5);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      c.fillStyle = grad;
      c.beginPath();
      c.arc(0, 0, rad * 2.5, 0, Math.PI * 2);
      c.fill();

      c.restore();
    };

    // Continuous Flowing Waveforms Ribbon (DAW / Studio Audio Spectrum)
    const drawFlowingWaveform = (
      c: CanvasRenderingContext2D,
      yBase: number,
      amplitude: number,
      frequency: number,
      speed: number,
      color: string,
      lineWidth: number
    ) => {
      c.save();
      c.strokeStyle = color;
      c.lineWidth = lineWidth;
      c.beginPath();

      const step = 8;
      for (let x = 0; x <= width; x += step) {
        // Multi-frequency composite wave for organic audio feel
        const wave1 = Math.sin(x * frequency + globalTime * speed);
        const wave2 = Math.sin(x * (frequency * 2.1) - globalTime * (speed * 0.7)) * 0.45;
        const wave3 = Math.cos(x * (frequency * 0.5) + globalTime * (speed * 1.3)) * 0.25;
        
        // Edge fade damping: smooth envelope at screen borders
        const edgeDist = Math.min(x, width - x);
        const damp = Math.min(1, edgeDist / 120);

        const y = yBase + (wave1 + wave2 + wave3) * amplitude * damp;

        if (x === 0) {
          c.moveTo(x, y);
        } else {
          c.lineTo(x, y);
        }
      }

      c.stroke();
      c.restore();
    };

    // Main animation loop
    const render = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      globalTime += dt;

      // Smooth mouse follow
      if (targetMouseX > -1000) {
        mouseX += (targetMouseX - mouseX) * 0.1;
        mouseY += (targetMouseY - mouseY) * 0.1;
      } else {
        mouseX = -9999;
        mouseY = -9999;
      }

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Color Palette Definition based on theme
      const redColor = isDark
        ? 'rgba(215, 38, 38, '
        : 'rgba(185, 28, 28, ';
      const neutralColor = isDark
        ? 'rgba(225, 225, 235, '
        : 'rgba(80, 85, 100, ';
      const waveRed = isDark
        ? 'rgba(185, 28, 28, 0.08)'
        : 'rgba(185, 28, 28, 0.05)';
      const waveZinc = isDark
        ? 'rgba(200, 205, 220, 0.045)'
        : 'rgba(100, 116, 139, 0.04)';

      // 1. Draw Background Flowing Sound Waves (Oscilloscope / Audio Spectrum)
      // Top/mid wave
      drawFlowingWaveform(ctx, height * 0.32, isMobile ? 18 : 28, 0.0028, 0.7, waveRed, 1.2);
      // Bottom/mid wave
      drawFlowingWaveform(ctx, height * 0.68, isMobile ? 22 : 36, 0.0021, -0.55, waveZinc, 1);

      // 2. Update and Draw Floating Studio Shapes
      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];

        // Motion physics
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.vRot;

        // Interactive gentle repulsion from cursor
        if (mouseX > -1000) {
          const dx = s.x - mouseX;
          const dy = s.y - mouseY;
          const distSq = dx * dx + dy * dy;
          const maxDist = 160;
          if (distSq < maxDist * maxDist && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / maxDist) * 0.8;
            s.x += (dx / dist) * force;
            s.y += (dy / dist) * force;
          }
        }

        // Screen wrap-around with padding
        const pad = s.size + 30;
        if (s.x < -pad) s.x = width + pad;
        if (s.x > width + pad) s.x = -pad;
        if (s.y < -pad) s.y = height + pad;
        if (s.y > height + pad) s.y = -pad;

        // Breathing opacity
        s.opacity = s.baseOpacity * (0.8 + 0.2 * Math.sin(globalTime * 1.5 + s.phase));
        ctx.globalAlpha = Math.max(0, Math.min(1, s.opacity));

        const chosenColor = s.colorType === 'red'
          ? `${redColor}${s.opacity})`
          : `${neutralColor}${s.opacity})`;

        switch (s.type) {
          case 'viewfinder':
            drawViewfinder(ctx, s, chosenColor);
            break;
          case 'waveform-bars':
            drawWaveformBars(
              ctx,
              s,
              `${redColor}${s.opacity * 1.3})`,
              `${neutralColor}${s.opacity})`
            );
            break;
          case 'rec-badge':
            drawRecBadge(ctx, s, `${redColor}${s.opacity * 1.5})`);
            break;
          case 'sound-ripple':
            drawSoundRipple(ctx, s, chosenColor);
            break;
          case 'aperture':
            drawAperture(ctx, s, chosenColor);
            break;
          case 'timecode':
            drawTimecode(ctx, s, chosenColor);
            break;
          case 'light-mote':
            drawLightMote(ctx, s, chosenColor);
            break;
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    // Tab visibility handling (pause when tab hidden to save CPU/battery)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', updateSize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
