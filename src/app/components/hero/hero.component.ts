import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements AfterViewInit, OnDestroy {

  @ViewChild('bokehCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private animId!: number;

  stats = [
    { count: 500, label: 'Events',   suffix: '+', current: 0 },
    { count: 8,   label: 'Years',    suffix: '+', current: 0 },
    { count: 99,  label: '% Happy',  suffix: '',  current: 0 }
  ];

  ngAfterViewInit(): void {
    this.initBokeh();

    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { this.animateCounters(); observer.disconnect(); }
      });
    }, { threshold: 0.5 });
    const el = document.querySelector('.hero-stats');
    if (el) observer.observe(el);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animId);
  }

  animateCounters(): void {
    this.stats.forEach(stat => {
      const step = stat.count / 60;
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, stat.count);
        stat.current = Math.floor(current);
        if (current >= stat.count) clearInterval(timer);
      }, 20);
    });
  }

  private initBokeh(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;
    const r = (a: number, b: number) => a + Math.random() * (b - a);

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      'rgba(200,54,94,',
      'rgba(232,123,154,',
      'rgba(180,100,200,',
      'rgba(240,180,100,',
      'rgba(255,200,220,',
      'rgba(200,160,240,',
    ];
    const pick = () => colors[Math.floor(Math.random() * colors.length)];

    const circles = Array.from({ length: 36 }, () => ({
      x: r(0, canvas.width),  y: r(0, canvas.height),
      radius: r(20, 85),      color: pick(),
      alpha: r(0.04, 0.11),   vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.22,
      pulse: r(0, Math.PI * 2), pulseSpeed: r(0.008, 0.018),
    }));

    const sparks = Array.from({ length: 12 }, () => ({
      x: r(0, canvas.width),  y: r(0, canvas.height),
      radius: r(2, 5),        color: pick(),
      alpha: r(0.3, 0.7),     vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.4,
      twinkle: r(0, Math.PI * 2), twinkleSpeed: r(0.03, 0.06),
    }));

    const wrap = (v: number, size: number, pad: number) => {
      if (v < -pad) return size + pad;
      if (v > size + pad) return -pad;
      return v;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      circles.forEach(c => {
        c.pulse += c.pulseSpeed;
        const rr = c.radius + Math.sin(c.pulse) * (c.radius * 0.08);
        const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, rr);
        g.addColorStop(0,   c.color + (c.alpha * 1.5) + ')');
        g.addColorStop(0.5, c.color + c.alpha + ')');
        g.addColorStop(1,   c.color + '0)');
        ctx.beginPath(); ctx.arc(c.x, c.y, rr, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
        c.x = wrap(c.x + c.vx, canvas.width,  c.radius);
        c.y = wrap(c.y + c.vy, canvas.height, c.radius);
      });

      sparks.forEach(s => {
        s.twinkle += s.twinkleSpeed;
        const a = s.alpha * (0.5 + 0.5 * Math.sin(s.twinkle));
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * 2.5);
        g.addColorStop(0,   s.color + (a * 1.8) + ')');
        g.addColorStop(0.4, s.color + a + ')');
        g.addColorStop(1,   s.color + '0)');
        ctx.beginPath(); ctx.arc(s.x, s.y, s.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
        s.x = wrap(s.x + s.vx, canvas.width,  s.radius);
        s.y = wrap(s.y + s.vy, canvas.height, s.radius);
      });

      this.animId = requestAnimationFrame(draw);
    };
    draw();
  }
}