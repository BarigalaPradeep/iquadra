import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse Parallax Observer
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 60FPS High-Performance Neural Particles & Energy Constellation System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 1. Slow Floating Particles
    const particleCount = Math.min(Math.floor(width / 18), 85);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.6,
        color: Math.random() > 0.4 ? '#38bdf8' : '#a855f7',
        baseAlpha: Math.random() * 0.45 + 0.25,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulseAngle: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3 - 0.1,
      });
    }

    // 2. Pulsing Network Nodes & Connecting Neural Lines
    const nodeCount = 22;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        pulseProgress: Math.random(),
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render Neural Network Connection Web
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        n1.x += n1.vx;
        n1.y += n1.vy;

        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 210) {
            const alpha = (1 - dist / 210) * 0.18;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();

            // Traveling Laser Pulses
            n1.pulseProgress += 0.0004;
            if (n1.pulseProgress > 1) n1.pulseProgress = 0;
            const px = n1.x + (n2.x - n1.x) * n1.pulseProgress;
            const py = n1.y + (n2.y - n1.y) * n1.pulseProgress;

            ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Render Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulseAngle += p.pulseSpeed;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const alpha = p.baseAlpha + Math.sin(p.pulseAngle) * 0.18;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, alpha));
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* 1. Interactive Ambient Radial Light Orbs (Mouse Parallax) */}
      <div 
        className="absolute top-[12%] left-[-5%] w-[650px] h-[650px] bg-cyan-600/25 rounded-full blur-[140px] animate-ambient-left transition-transform duration-700 ease-out" 
        style={{ transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)` }}
      />
      <div 
        className="absolute top-[20%] right-[-5%] w-[700px] h-[700px] bg-purple-600/30 rounded-full blur-[160px] animate-ambient-right transition-transform duration-700 ease-out"
        style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
      />
      
      {/* Centered Cybernetic Glow Aura behind 3D Pedestal Stage */}
      <div className="absolute top-[18%] right-[8%] w-[750px] h-[750px] bg-gradient-radial from-cyan-400/35 via-indigo-600/25 to-transparent rounded-full blur-[130px] animate-pulse" />

      {/* 2. Rotating Holographic Background Rings behind Pedestal Stage */}
      <div className="absolute top-[41%] right-[22%] -translate-y-1/2 translate-x-1/2 w-[880px] h-[880px] rounded-full border border-cyan-400/25 border-dashed animate-spin-slow" />
      <div className="absolute top-[41%] right-[22%] -translate-y-1/2 translate-x-1/2 w-[680px] h-[680px] rounded-full border border-purple-500/25 border-dotted animate-spin-reverse-slow" />
      <div className="absolute top-[41%] right-[22%] -translate-y-1/2 translate-x-1/2 w-[520px] h-[520px] rounded-full border border-indigo-400/15 animate-spin-slow" style={{ animationDuration: '60s' }} />

      {/* 3. Shooting Meteor Comet Trails */}
      <div className="absolute top-[10%] right-[15%] w-36 h-[1.5px] bg-gradient-to-l from-transparent via-cyan-400 to-transparent rotate-[-45deg] animate-meteor-1" />
      <div className="absolute top-[30%] right-[35%] w-44 h-[1.5px] bg-gradient-to-l from-transparent via-purple-400 to-transparent rotate-[-45deg] animate-meteor-2" />

      {/* 4. Horizontal Light Energy Beams */}
      <div className="absolute top-[35%] left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-light-streak" />
      <div className="absolute top-[65%] right-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-purple-400/50 to-transparent animate-light-streak" style={{ animationDelay: '5s' }} />

      {/* 5. Moving 3D Cybernetic Perspective Grid Floor */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[400px] opacity-25 animate-grid-move" 
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(168, 85, 247, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom center',
        }}
      />

      {/* 6. 60FPS Canvas Neural Particles & Network System */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-85" />

    </div>
  );
}
