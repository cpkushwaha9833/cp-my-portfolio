"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2, X } from "lucide-react";

const STORAGE_KEY = "cp-runner-best";

/* ------------------------------------------------------------------ */
/* Game engine (plain canvas, no React state inside the loop)          */
/* ------------------------------------------------------------------ */
function createGame(canvas: HTMLCanvasElement, onBest: (b: number) => void) {
  const W = 720;
  const H = 240;
  const GROUND = 196;
  const PW = 34;
  const PH = 34;
  const PX = 64;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);

  const css = getComputedStyle(document.documentElement);
  const col = (n: string, d: string) => css.getPropertyValue(n).trim() || d;
  const c1 = col("--c1", "#22d3ee");
  const c2 = col("--c2", "#8b5cf6");
  const c3 = col("--c3", "#f472b6");

  const hexA = (hex: string, a: number) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };

  const labels = ["404", "500", "NaN", "null", "CORS", "bug", "undefined"];
  type Ob = { x: number; w: number; h: number; label: string };

  let best = 0;
  try {
    best = Number(localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    /* ignore */
  }
  onBest(best);

  let state: "ready" | "running" | "over" = "ready";
  let py = GROUND - PH;
  let vy = 0;
  let onGround = true;
  let obs: Ob[] = [];
  let speed = 330;
  let score = 0;
  let gap = 1;
  let groundOffset = 0;
  let overAt = 0;
  let time = 0;
  const stars = Array.from({ length: 36 }, () => ({
    x: Math.random() * W,
    y: Math.random() * (GROUND - 60),
    s: Math.random() * 1.6 + 0.4,
  }));

  const reset = () => {
    py = GROUND - PH;
    vy = 0;
    onGround = true;
    obs = [];
    speed = 330;
    score = 0;
    gap = 1;
    state = "running";
  };

  const jump = () => {
    if (state === "ready") {
      reset();
    } else if (state === "over") {
      if (performance.now() - overAt > 350) reset();
      return;
    }
    if (onGround) {
      vy = -760;
      onGround = false;
    }
  };

  const gameOver = () => {
    state = "over";
    overAt = performance.now();
    const s = Math.floor(score);
    if (s > best) {
      best = s;
      onBest(best);
      try {
        localStorage.setItem(STORAGE_KEY, String(best));
      } catch {
        /* ignore */
      }
    }
  };

  const update = (dt: number) => {
    time += dt;
    if (state !== "running") return;

    speed = Math.min(330 + score * 1.4, 760);
    vy += 2300 * dt;
    py += vy * dt;
    if (py >= GROUND - PH) {
      py = GROUND - PH;
      vy = 0;
      onGround = true;
    }

    gap -= dt;
    if (gap <= 0) {
      const label = labels[Math.floor(Math.random() * labels.length)];
      ctx.font = "bold 14px ui-monospace, monospace";
      const w = Math.max(40, ctx.measureText(label).width + 22);
      obs.push({ x: W + 20, w, h: 32 + Math.random() * 18, label });
      gap = Math.max(0.75, 0.95 + Math.random() * 0.9 - score / 1500);
    }

    obs.forEach((o) => (o.x -= speed * dt));
    obs = obs.filter((o) => o.x + o.w > -10);
    groundOffset = (groundOffset + speed * dt) % 40;
    score += dt * 12;

    // collisions
    for (const o of obs) {
      const hit =
        PX + 5 < o.x + o.w - 3 &&
        PX + PW - 5 > o.x + 3 &&
        py + 5 < GROUND &&
        py + PH - 3 > GROUND - o.h + 3;
      if (hit) {
        gameOver();
        break;
      }
    }
  };

  const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);

    // stars
    stars.forEach((s, i) => {
      const tw = 0.5 + 0.5 * Math.sin(time * 2 + i);
      ctx.fillStyle = `rgba(255,255,255,${0.15 + tw * 0.4})`;
      const sx = (((s.x - time * (state === "running" ? speed * 0.05 : 6) * s.s) % W) + W) % W;
      ctx.fillRect(sx, s.y, s.s, s.s);
    });

    // ground
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, GROUND + 1);
    ctx.lineTo(W, GROUND + 1);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    for (let x = -groundOffset; x < W; x += 40) ctx.fillRect(x, GROUND + 10, 14, 2);

    // obstacles
    ctx.font = "bold 14px ui-monospace, monospace";
    ctx.textAlign = "center";
    obs.forEach((o) => {
      roundRect(o.x, GROUND - o.h, o.w, o.h, 8);
      ctx.fillStyle = hexA(c3, 0.16);
      ctx.fill();
      ctx.strokeStyle = c3;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = c3;
      ctx.fillText(o.label, o.x + o.w / 2, GROUND - o.h / 2 + 5);
    });

    // player
    const bob = onGround && state === "running" ? Math.sin(time * 28) * 1.5 : 0;
    const g = ctx.createLinearGradient(PX, py, PX + PW, py + PH);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.shadowColor = hexA(c2, 0.7);
    ctx.shadowBlur = 16;
    roundRect(PX, py + bob, PW, PH, 10);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowBlur = 0;
    roundRect(PX + 15, py + bob + 8, 16, 12, 6);
    ctx.fillStyle = "rgba(7,8,15,0.85)";
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.arc(PX + 24, py + bob + 14, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // HUD
    ctx.textAlign = "right";
    ctx.font = "bold 16px ui-monospace, monospace";
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillText(`SCORE ${String(Math.floor(score)).padStart(5, "0")}`, W - 16, 28);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillText(`BEST ${String(best).padStart(5, "0")}`, W - 16, 50);

    // overlays
    ctx.textAlign = "center";
    if (state === "ready") {
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.font = "bold 20px ui-monospace, monospace";
      ctx.fillText("Press Space or tap to start", W / 2, 96);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.font = "14px ui-monospace, monospace";
      ctx.fillText("Jump over the errors. Ship the feature.", W / 2, 122);
    } else if (state === "over") {
      ctx.fillStyle = "rgba(7,8,15,0.55)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 26px ui-monospace, monospace";
      ctx.fillText("Build failed", W / 2, 92);
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.font = "14px ui-monospace, monospace";
      ctx.fillText(
        `Score ${Math.floor(score)}  ·  Press Space or tap to retry`,
        W / 2,
        122
      );
    }
  };

  let last = performance.now();
  let raf = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
  };
  raf = requestAnimationFrame(loop);

  return { jump, destroy: () => cancelAnimationFrame(raf) };
}

/* ------------------------------------------------------------------ */
/* Floating button + modal                                             */
/* ------------------------------------------------------------------ */
export function GameButton() {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={() => window.dispatchEvent(new Event("open-game"))}
      aria-label="Play Bug Runner game"
      data-no-mascot
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[var(--c1)] via-[var(--c2)] to-[var(--c3)] text-white shadow-[0_0_24px_rgb(var(--c2-rgb)/0.5)]"
    >
      <Gamepad2 className="h-5 w-5" />
    </motion.button>
  );
}

export function GameModal() {
  const [open, setOpen] = useState(false);
  const [best, setBest] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<ReturnType<typeof createGame> | null>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-game", show);
    return () => window.removeEventListener("open-game", show);
  }, []);

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    gameRef.current = createGame(canvasRef.current, setBest);
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.code === "Space" || e.key === "ArrowUp" || e.key === "w") {
        e.preventDefault();
        gameRef.current?.jump();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      gameRef.current?.destroy();
      gameRef.current = null;
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-no-mascot
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl border border-white/15 bg-[rgb(var(--bg2-rgb)/0.97)] p-5 shadow-[0_0_80px_rgb(var(--c2-rgb)/0.35)] sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-white sm:text-2xl">Bug Runner</h3>
                <p className="text-sm text-slate-400">
                  Space / ↑ / tap to jump. Best: {best}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close game"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                e.preventDefault();
                gameRef.current?.jump();
              }}
              className="w-full touch-none select-none rounded-2xl border border-white/10 bg-[rgb(var(--bg-rgb)/0.7)]"
              style={{ aspectRatio: "720 / 240" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
