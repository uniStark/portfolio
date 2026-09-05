"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 7;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const count = window.matchMedia("(max-width: 700px)").matches ? 900 : 1800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 3.8;
      const angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 1.4;
      color.setHSL(Math.random() > 0.82 ? 0.48 : 0.56, 0.8, 0.55 + Math.random() * 0.3);
      colors.set([color.r, color.g, color.b], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({ size: 0.026, vertexColors: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const pointer = new THREE.Vector2();
    const target = new THREE.Vector2();
    let pulse = 0;
    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const onPointerDown = () => { pulse = 1; };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    const resize = () => { const width = mount.clientWidth || window.innerWidth; const height = mount.clientHeight || window.innerHeight; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); };
    resize(); window.addEventListener("resize", resize);
    let frame = 0;
    const animate = () => { frame = requestAnimationFrame(animate); pointer.lerp(target, 0.035); pulse *= 0.94; particles.rotation.y += 0.0007 + pulse * 0.025; particles.rotation.x = pointer.y * 0.035; particles.position.x = pointer.x * 0.12; particles.position.y = -pointer.y * 0.08; material.size = 0.026 + pulse * 0.04; material.opacity = 0.72 + pulse * 0.2; renderer.render(scene, camera); };
    animate();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", onPointerMove); window.removeEventListener("pointerdown", onPointerDown); window.removeEventListener("resize", resize); geometry.dispose(); material.dispose(); renderer.dispose(); mount.removeChild(renderer.domElement); };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] opacity-80" />;
}
