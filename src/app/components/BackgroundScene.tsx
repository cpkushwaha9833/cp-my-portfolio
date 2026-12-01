"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

function makeSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export default function BackgroundScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    /* Theme colours (read from CSS variables, updated on "themechange") */
    const c1 = new THREE.Color();
    const c2 = new THREE.Color();
    const c3 = new THREE.Color();
    const bg = new THREE.Color();
    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      const get = (n: string, d: string) => cs.getPropertyValue(n).trim() || d;
      c1.set(get("--c1", "#22d3ee"));
      c2.set(get("--c2", "#8b5cf6"));
      c3.set(get("--c3", "#f472b6"));
      bg.set(get("--bg", "#07080f"));
    };
    readTheme();

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(bg.getHex(), 0.035);

    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const world = new THREE.Group();
    scene.add(world);

    /* Particle field */
    const count = isMobile ? 700 : 1600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const tvals = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      tvals[i] = Math.random();
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    pGeo.setAttribute("color", colorAttr);

    const tmp = new THREE.Color();
    const paintParticles = () => {
      for (let i = 0; i < count; i++) {
        const t = tvals[i];
        if (t < 0.5) tmp.copy(c1).lerp(c2, t * 2);
        else tmp.copy(c2).lerp(c3, (t - 0.5) * 2);
        colors[i * 3] = tmp.r;
        colors[i * 3 + 1] = tmp.g;
        colors[i * 3 + 2] = tmp.b;
      }
      colorAttr.needsUpdate = true;
    };
    paintParticles();

    const sprite = makeSprite();
    const pMat = new THREE.PointsMaterial({
      size: 0.16,
      map: sprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pGeo, pMat);
    world.add(points);

    /* Floating wireframe shapes */
    const shapeDefs = [
      { geo: new THREE.IcosahedronGeometry(1.5, 0), pos: [-5.5, 2, -3] },
      { geo: new THREE.TorusKnotGeometry(0.9, 0.28, 120, 16), pos: [5.5, -1.5, -4] },
      { geo: new THREE.OctahedronGeometry(1.1, 0), pos: [1, 4, -6] },
    ];
    const shapeColors = [c1, c2, c3];
    const shapes = shapeDefs.map((d, i) => {
      const mat = new THREE.MeshBasicMaterial({
        color: shapeColors[i].getHex(),
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      const mesh = new THREE.Mesh(d.geo, mat);
      mesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
      world.add(mesh);
      return mesh;
    });

    const onTheme = () => {
      readTheme();
      paintParticles();
      (scene.fog as THREE.FogExp2).color.copy(bg);
      shapes.forEach((s, i) =>
        (s.material as THREE.MeshBasicMaterial).color.copy(shapeColors[i])
      );
    };
    window.addEventListener("themechange", onTheme);

    /* Interaction state */
    const mouse = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let scrollY = window.scrollY;
    const onScroll = () => (scrollY = window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      if (!reduceMotion) {
        points.rotation.y = t * 0.025;
        points.rotation.x = t * 0.012;
        shapes.forEach((s, i) => {
          s.rotation.x = t * (0.18 + i * 0.05);
          s.rotation.y = t * (0.22 + i * 0.04);
          s.position.y += Math.sin(t * 0.6 + i) * 0.0025;
        });
      }

      // Parallax with mouse + scroll
      camera.position.x += (mouse.x * 0.9 - camera.position.x) * 0.04;
      const targetY = -mouse.y * 0.6 - scrollY * 0.0016;
      camera.position.y += (targetY - camera.position.y) * 0.04;
      world.rotation.y += (scrollY * 0.0004 - world.rotation.y) * 0.05;
      camera.lookAt(0, camera.position.y * 0.3, 0);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("themechange", onTheme);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      pGeo.dispose();
      pMat.dispose();
      sprite.dispose();
      shapeDefs.forEach((d) => d.geo.dispose());
      shapes.forEach((s) => (s.material as THREE.Material).dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <>
      {/* Base colour + aurora glows + subtle grid (all theme-aware) */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 overflow-hidden"
        style={{ background: "var(--bg)", transition: "background 0.6s" }}
      >
        <motion.div
          className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{ background: "rgb(var(--c1-rgb) / 0.16)" }}
          animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-40 top-1/3 h-[38rem] w-[38rem] rounded-full blur-3xl"
          style={{ background: "rgb(var(--c2-rgb) / 0.18)" }}
          animate={{ x: [0, -90, 0], y: [0, 70, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-48 left-1/4 h-[32rem] w-[32rem] rounded-full blur-3xl"
          style={{ background: "rgb(var(--c3-rgb) / 0.12)" }}
          animate={{ x: [0, 60, 0], y: [0, -60, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    </>
  );
}
