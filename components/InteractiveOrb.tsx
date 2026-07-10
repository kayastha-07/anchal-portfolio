import React, { useEffect, useRef } from 'react';

const InteractiveOrb: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const points: Point3D[] = [];
    const numPoints = 160;
    const radius = 90;

    class Point3D {
      x: number;
      y: number;
      z: number;
      ox: number;
      oy: number;
      oz: number;
      color: string;

      constructor(theta: number, phi: number) {
        this.x = Math.sin(theta) * Math.cos(phi) * radius;
        this.y = Math.sin(theta) * Math.sin(phi) * radius;
        this.z = Math.cos(theta) * radius;
        
        this.ox = this.x;
        this.oy = this.y;
        this.oz = this.z;
        
        this.color = Math.random() > 0.5 ? 'rgba(0, 217, 255,' : 'rgba(181, 0, 255,';
      }

      rotateY(angle: number) {
        const rad = angle;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const x1 = this.x * cos - this.z * sin;
        const z1 = this.x * sin + this.z * cos;
        this.x = x1;
        this.z = z1;
      }

      rotateX(angle: number) {
        const rad = angle;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const y1 = this.y * cos - this.z * sin;
        const z1 = this.y * sin + this.z * cos;
        this.y = y1;
        this.z = z1;
      }

      project(w: number, h: number, fov: number, mouseInfluenceX: number, mouseInfluenceY: number) {
        const time = Date.now() * 0.0015;
        const morph = 1 + Math.sin(time + this.ox * 0.05 + this.oy * 0.05) * 0.08;
        
        const px = this.x * morph;
        const py = this.y * morph;
        const pz = this.z * morph;

        const cosY = Math.cos(mouseInfluenceX);
        const sinY = Math.sin(mouseInfluenceX);
        const rx = px * cosY - pz * sinY;
        const rz = px * sinY + pz * cosY;

        const cosX = Math.cos(mouseInfluenceY);
        const sinX = Math.sin(mouseInfluenceY);
        const ry = py * cosX - rz * sinX;
        const rzFinal = py * sinX + rz * cosX;

        const distance = 250;
        const scale = fov / (distance + rzFinal);
        const projX = rx * scale + w / 2;
        const projY = ry * scale + h / 2;
        
        return {
          x: projX,
          y: projY,
          size: Math.max(scale * 1.8, 0.5),
          alpha: Math.max((rzFinal + radius) / (2 * radius), 0.15)
        };
      }
    }

    for (let i = 0; i < numPoints; i++) {
      const theta = Math.acos(1 - 2 * (i / numPoints));
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const phi = 2 * Math.PI * goldenRatio * i;
      points.push(new Point3D(theta, phi));
    }

    const resizeCanvas = () => {
      canvas.width = 240;
      canvas.height = 240;
    };
    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      mouseRef.current.targetX = (e.clientX - cx) / window.innerWidth * 1.5;
      mouseRef.current.targetY = (e.clientY - cy) / window.innerHeight * 1.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const angleSpeed = 0.006;
      
      points.forEach(p => {
        p.rotateY(angleSpeed);
        p.rotateX(angleSpeed * 0.5);
      });

      const projected = points.map(p => 
        p.project(canvas.width, canvas.height, 150, mouseRef.current.x, mouseRef.current.y)
      );

      ctx.lineWidth = 0.35;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 28) {
            const alpha = (1 - dist / 28) * 0.09 * Math.min(projected[i].alpha, projected[j].alpha);
            ctx.strokeStyle = `rgba(0, 217, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      projected.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        const originalPoint = points[idx];
        ctx.fillStyle = originalPoint.color + `${p.alpha * 0.85})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-60 h-60 flex items-center justify-center">
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 blur-2xl animate-pulse" />
      <canvas ref={canvasRef} className="relative z-10 block" />
    </div>
  );
};

export default InteractiveOrb;