/* ============================================
   StarTrek — Particle / Star Field Animation
   ============================================ */

class ParticleField {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.shootingStars = [];
    this.mouse = { x: null, y: null };
    this.particleCount = 120;
    this.connectionDistance = 140;
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    // Create particles
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(this.createParticle());
    }

    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticle() {
    const colors = [
      'rgba(124, 58, 237, ',   // purple
      'rgba(6, 182, 212, ',     // cyan
      'rgba(16, 185, 129, ',    // green
      'rgba(245, 158, 11, ',    // amber
      'rgba(255, 255, 255, ',   // white
    ];
    const weights = [0.3, 0.25, 0.15, 0.1, 0.2];
    let r = Math.random(), cum = 0, colorBase = colors[colors.length - 1];
    for (let i = 0; i < weights.length; i++) {
      cum += weights[i];
      if (r < cum) { colorBase = colors[i]; break; }
    }

    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 2 + 0.5,
      colorBase: colorBase,
      alpha: Math.random() * 0.5 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
      pulsePhase: Math.random() * Math.PI * 2,
    };
  }

  drawParticle(p, time) {
    const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7;
    const alpha = p.alpha * pulse;

    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = p.colorBase + alpha + ')';
    this.ctx.fill();

    // Glow effect for larger particles
    if (p.radius > 1.5) {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
      this.ctx.fillStyle = p.colorBase + (alpha * 0.15) + ')';
      this.ctx.fill();
    }
  }

  drawConnections(time) {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.connectionDistance) {
          const alpha = (1 - dist / this.connectionDistance) * 0.12;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
  }

  spawnShootingStar() {
    if (Math.random() > 0.995) {
      this.shootingStars.push({
        x: Math.random() * this.canvas.width,
        y: 0,
        vx: (Math.random() - 0.3) * 6,
        vy: Math.random() * 4 + 3,
        life: 1,
        decay: 0.015 + Math.random() * 0.01,
        length: 40 + Math.random() * 60,
      });
    }
  }

  drawShootingStars() {
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      const tailX = s.x - s.vx * (s.length / 8);
      const tailY = s.y - s.vy * (s.length / 8);

      const grad = this.ctx.createLinearGradient(tailX, tailY, s.x, s.y);
      grad.addColorStop(0, `rgba(255, 255, 255, 0)`);
      grad.addColorStop(1, `rgba(255, 255, 255, ${s.life * 0.8})`);

      this.ctx.beginPath();
      this.ctx.moveTo(tailX, tailY);
      this.ctx.lineTo(s.x, s.y);
      this.ctx.strokeStyle = grad;
      this.ctx.lineWidth = 1.5;
      this.ctx.stroke();

      // Head glow
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${s.life})`;
      this.ctx.fill();

      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;

      if (s.life <= 0) this.shootingStars.splice(i, 1);
    }
  }

  updateParticle(p) {
    p.x += p.vx;
    p.y += p.vy;

    // Mouse interaction
    if (this.mouse.x !== null) {
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        const force = (200 - dist) / 200 * 0.01;
        p.vx += dx * force;
        p.vy += dy * force;
      }
    }

    // Damping
    p.vx *= 0.999;
    p.vy *= 0.999;

    // Wrap around
    if (p.x < -10) p.x = this.canvas.width + 10;
    if (p.x > this.canvas.width + 10) p.x = -10;
    if (p.y < -10) p.y = this.canvas.height + 10;
    if (p.y > this.canvas.height + 10) p.y = -10;
  }

  animate() {
    const time = performance.now() / 1000;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw connections
    this.drawConnections(time);

    // Draw and update particles
    for (const p of this.particles) {
      this.drawParticle(p, time);
      this.updateParticle(p);
    }

    // Shooting stars
    this.spawnShootingStar();
    this.drawShootingStars();

    requestAnimationFrame(() => this.animate());
  }
}

// Auto-init if canvas exists
document.addEventListener('DOMContentLoaded', () => {
  new ParticleField('particle-canvas');
});
