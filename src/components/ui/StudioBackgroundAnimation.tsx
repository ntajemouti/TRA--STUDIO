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
  colorType: 'red' | 'neutral' | 'amber';
}

interface AmbientOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  phase: number;
}

interface StudioBackgroundAnimationProps {
  paused?: boolean;
}

export const StudioBackgroundAnimation: React.FC<StudioBackgroundAnimationProps> = ({
  paused = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useThemeLanguage();

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let resizeTimer: number | null = null;
    let width = 0;
    let height = 0;

    // Mouse coordinates for interactive reaction
    let mouseX = -9999;
    let mouseY = -9999;
    let targetMouseX = -9999;
    let targetMouseY = -9999;

    // Cap DPR to 1 for ambient background canvas (cuts GPU fill-rate by 75% on Retina screens)
    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(updateSize, 150);
    };

    updateSize();

    const isMobile = width < 768;
    const SHAPE_COUNT = isMobile ? 6 : 12;
    const MOTE_COUNT = isMobile ? 8 : 16;

    // 1. Large Ambient Floating Studio Light Orbs
    const orbs: AmbientOrb[] = [
      {
        x: width * 0.2,
        y: height * 0.3,
        vx: 0.18,
        vy: 0.12,
        radius: isMobile ? 220 : 380,
        color: isDark ? 'rgba(139, 0, 0, 0.18)' : 'rgba(185, 28, 28, 0.08)',
        phase: 0,
      },
      {
        x: width * 0.8,
        y: height * 0.65,
        vx: -0.15,
        vy: -0.16,
        radius: isMobile ? 260 : 440,
        color: isDark ? 'rgba(180, 20, 20, 0.14)' : 'rgba(220, 38, 38, 0.06)',
        phase: Math.PI / 2,
      },
      {
        x: width * 0.5,
        y: height * 0.85,
        vx: 0.12,
        vy: -0.14,
        radius: isMobile ? 200 : 340,
        color: isDark ? 'rgba(215, 38, 38, 0.12)' : 'rgba(185, 28, 28, 0.05)',
        phase: Math.PI,
      },
      {
        x: width * 0.7,
        y: height * 0.2,
        vx: -0.14,
        vy: 0.15,
        radius: isMobile ? 180 : 300,
        color: isDark ? 'rgba(90, 10, 10, 0.15)' : 'rgba(140, 30, 30, 0.05)',
        phase: Math.PI * 1.5,
      },
    ];

    const TIMECODE_SAMPLES = [
      '00:04:18:24',
      '48 kHz • 24-BIT',
      'TRA • 4K RAW',
      'REC ● 24 FPS',
      'SHURE SM7B',
      'CH 01 • +4 dB',
    ];

    // 2. Floating Studio Shapes (Viewfinders, VU-meters, REC, Soundwaves, Aperture)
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
      const isRed = i % 2 === 0;

      shapes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.3 - 0.12, // gentle natural drift
        size:
          type === 'viewfinder' ? (isMobile ? 38 : 50) + Math.random() * 16 :
          type === 'aperture' ? 34 + Math.random() * 16 :
          type === 'waveform-bars' ? 34 :
          type === 'sound-ripple' ? 44 + Math.random() * 26 :
          28,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.005,
        type,
        opacity: 0,
        baseOpacity: isRed ? (isDark ? 0.38 : 0.25) : (isDark ? 0.24 : 0.16),
        phase: Math.random() * Math.PI * 2,
        text: type === 'timecode' ? TIMECODE_SAMPLES[i % TIMECODE_SAMPLES.length] : undefined,
        colorType: isRed ? 'red' : 'neutral',
      });
    }

    // 3. Floating Studio Spotlight Dust Motes / Bokeh
    for (let i = 0; i < MOTE_COUNT; i++) {
      const isRed = Math.random() < 0.45;
      shapes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.25 - Math.random() * 0.35, // float upward through studio lights
        size: 2 + Math.random() * 4,
        rotation: 0,
        vRot: 0,
        type: 'light-mote',
        opacity: 0,
        baseOpacity: isRed ? (isDark ? 0.45 : 0.25) : (isDark ? 0.32 : 0.18),
        phase: Math.random() * Math.PI * 2,
        colorType: isRed ? 'red' : 'neutral',
      });
    }

    // Mouse handlers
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
    window.addEventListener('resize', handleResize, { passive: true });

    let lastTime = performance.now();
    let lastFrameTime = 0;
    const FRAME_INTERVAL = 1000 / 30; // Smooth 30fps cap for ambient background
    let globalTime = 0;

    // Drawing Helpers
    const drawAmbientOrbs = (c: CanvasRenderingContext2D) => {
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce gently inside padding
        if (orb.x < -orb.radius * 0.5) orb.vx = Math.abs(orb.vx);
        if (orb.x > width + orb.radius * 0.5) orb.vx = -Math.abs(orb.vx);
        if (orb.y < -orb.radius * 0.5) orb.vy = Math.abs(orb.vy);
        if (orb.y > height + orb.radius * 0.5) orb.vy = -Math.abs(orb.vy);

        const currentRadius = orb.radius * (0.9 + 0.1 * Math.sin(globalTime * 0.8 + orb.phase));
        const grad = c.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, currentRadius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        c.fillStyle = grad;
        c.beginPath();
        c.arc(orb.x, orb.y, currentRadius, 0, Math.PI * 2);
        c.fill();
      }
    };

    const drawViewfinder = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);
      c.strokeStyle = color;
      c.lineWidth = 1.2;

      const half = s.size / 2;
      const arm = s.size * 0.28;

      // 4 Corner Brackets
      c.beginPath();
      // Top-Left
      c.moveTo(-half + arm, -half);
      c.lineTo(-half, -half);
      c.lineTo(-half, -half + arm);
      // Top-Right
      c.moveTo(half - arm, -half);
      c.lineTo(half, -half);
      c.lineTo(half, -half + arm);
      // Bottom-Left
      c.moveTo(-half, half - arm);
      c.lineTo(-half, half);
      c.lineTo(-half + arm, half);
      // Bottom-Right
      c.moveTo(half - arm, half);
      c.lineTo(half, half);
      c.lineTo(half, half - arm);
      c.stroke();

      // Center crosshair
      const ch = 4;
      c.beginPath();
      c.moveTo(-ch, 0);
      c.lineTo(ch, 0);
      c.moveTo(0, -ch);
      c.lineTo(0, ch);
      c.stroke();

      // Mini corner label
      c.font = '600 7.5px ui-monospace, SFMono-Regular, monospace';
      c.fillStyle = color;
      c.textAlign = 'right';
      c.fillText('4K', half - 2, half - 3);

      c.restore();
    };

    const drawWaveformBars = (c: CanvasRenderingContext2D, s: StudioShape, colorRed: string, colorNeutral: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);

      const numBars = 5;
      const barWidth = 3;
      const gap = 3.5;
      const totalWidth = numBars * barWidth + (numBars - 1) * gap;
      const startX = -totalWidth / 2;

      for (let i = 0; i < numBars; i++) {
        const wave = Math.sin(globalTime * 3 + s.phase + i * 1.1);
        const barHeight = Math.max(5, (s.size * 0.35) + wave * (s.size * 0.45));
        
        c.fillStyle = (i === 3 || i === 4) ? colorRed : colorNeutral;
        
        const bx = startX + i * (barWidth + gap);
        const by = -barHeight / 2;
        
        c.beginPath();
        if (c.roundRect) {
          c.roundRect(bx, by, barWidth, barHeight, 1.5);
        } else {
          c.rect(bx, by, barWidth, barHeight);
        }
        c.fill();
      }

      c.restore();
    };

    const drawRecBadge = (c: CanvasRenderingContext2D, s: StudioShape, colorRed: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.rotate(s.rotation);

      const pulse = 0.75 + 0.25 * Math.sin(globalTime * 3.5 + s.phase);
      const dotRadius = 4.2;

      // Glow halo
      const aura = c.createRadialGradient(0, 0, 1, 0, 0, 14);
      aura.addColorStop(0, colorRed);
      aura.addColorStop(1, 'rgba(139, 0, 0, 0)');
      c.fillStyle = aura;
      c.beginPath();
      c.arc(0, 0, 14, 0, Math.PI * 2);
      c.fill();

      // Solid REC Dot
      c.fillStyle = colorRed;
      c.beginPath();
      c.arc(0, 0, dotRadius * pulse, 0, Math.PI * 2);
      c.fill();

      // Text "REC"
      c.font = '700 9.5px ui-monospace, SFMono-Regular, monospace';
      c.fillStyle = colorRed;
      c.textBaseline = 'middle';
      c.fillText('REC', dotRadius + 6, 0);

      c.restore();
    };

    const drawSoundRipple = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);
      c.strokeStyle = color;
      c.lineWidth = 1.2;

      const progress = (globalTime * 0.4 + s.phase) % 1;
      const rings = 3;

      for (let r = 0; r < rings; r++) {
        const ringProgress = (progress + r / rings) % 1;
        const currentRadius = ringProgress * (s.size * 0.85);
        const ringAlpha = (1 - ringProgress);

        c.globalAlpha = Math.max(0, Math.min(1, s.opacity * ringAlpha));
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
      c.lineWidth = 1.2;

      const r = s.size * 0.45;
      const blades = 6;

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
      c.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
      c.fillStyle = color;
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillText(s.text, 0, 0);
      c.restore();
    };

    const drawLightMote = (c: CanvasRenderingContext2D, s: StudioShape, color: string) => {
      c.save();
      c.translate(s.x, s.y);

      const rad = s.size * (0.85 + 0.25 * Math.sin(globalTime * 2.5 + s.phase));
      const grad = c.createRadialGradient(0, 0, 0, 0, 0, rad * 3);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      c.fillStyle = grad;
      c.beginPath();
      c.arc(0, 0, rad * 3, 0, Math.PI * 2);
      c.fill();

      c.restore();
    };

    // Flowing Waveform Ribbon (Oscilloscope DAW Audio Stream — zero CPU shadowBlur)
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

      const step = 10;
      for (let x = 0; x <= width; x += step) {
        const wave1 = Math.sin(x * frequency + globalTime * speed);
        const wave2 = Math.sin(x * (frequency * 2.2) - globalTime * (speed * 0.8)) * 0.5;
        const wave3 = Math.cos(x * (frequency * 0.6) + globalTime * (speed * 1.4)) * 0.3;
        
        const edgeDist = Math.min(x, width - x);
        const damp = Math.min(1, edgeDist / 100);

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

    // Main animation loop (throttled to 30fps for zero main-thread stutter)
    const render = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (currentTime - lastFrameTime < FRAME_INTERVAL) return;
      lastFrameTime = currentTime;

      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      globalTime += dt;

      // Mouse smooth follow
      if (targetMouseX > -1000) {
        mouseX += (targetMouseX - mouseX) * 0.12;
        mouseY += (targetMouseY - mouseY) * 0.12;
      } else {
        mouseX = -9999;
        mouseY = -9999;
      }

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Moving Ambient Studio Glow Orbs
      drawAmbientOrbs(ctx);

      // Color Palette Definition
      const redColor = isDark
        ? 'rgba(235, 45, 45, '
        : 'rgba(200, 30, 30, ';
      const neutralColor = isDark
        ? 'rgba(240, 240, 250, '
        : 'rgba(70, 75, 90, ';
      const waveRed = isDark
        ? 'rgba(220, 38, 38, 0.28)'
        : 'rgba(185, 28, 28, 0.15)';
      const waveZinc = isDark
        ? 'rgba(220, 225, 240, 0.16)'
        : 'rgba(80, 95, 120, 0.12)';
      // 2. Draw Moving Audio Waveforms Across Canvas Width
      // Wave 1: Studio Red Wave
      drawFlowingWaveform(
        ctx,
        height * 0.28,
        isMobile ? 24 : 38,
        0.0026,
        0.85,
        waveRed,
        1.8
      );
      // Wave 2: Studio Silver / Zinc Audio Wave
      drawFlowingWaveform(
        ctx,
        height * 0.65,
        isMobile ? 28 : 46,
        0.002,
        -0.7,
        waveZinc,
        1.5
      );

      // 3. Update and Draw Moving Studio Shapes
      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];

        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.vRot;

        // Interactive mouse gentle repulsion
        if (mouseX > -1000) {
          const dx = s.x - mouseX;
          const dy = s.y - mouseY;
          const distSq = dx * dx + dy * dy;
          const maxDist = 180;
          if (distSq < maxDist * maxDist && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / maxDist) * 1.1;
            s.x += (dx / dist) * force;
            s.y += (dy / dist) * force;
          }
        }

        // Screen wrap-around with generous padding
        const pad = s.size + 40;
        if (s.x < -pad) s.x = width + pad;
        if (s.x > width + pad) s.x = -pad;
        if (s.y < -pad) s.y = height + pad;
        if (s.y > height + pad) s.y = -pad;

        // Breathing Opacity
        s.opacity = s.baseOpacity * (0.8 + 0.2 * Math.sin(globalTime * 2 + s.phase));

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
            drawRecBadge(ctx, s, `${redColor}${s.opacity * 1.4})`);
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
    };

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
      if (resizeTimer) window.clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark, paused]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
