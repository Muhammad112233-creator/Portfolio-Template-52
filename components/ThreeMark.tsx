"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeMark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.classList.add("webgl-unavailable");
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 0, 5.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);

    const warm = new THREE.Color("#d9cdb8");
    const silver = new THREE.Color("#e8e5df");
    const group = new THREE.Group();
    scene.add(group);

    const knotGeometry = new THREE.TorusKnotGeometry(0.92, 0.155, 240, 20, 2, 3);
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: silver,
      metalness: 0.62,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
      reflectivity: 0.9,
    });
    const knot = new THREE.Mesh(knotGeometry, knotMaterial);
    knot.rotation.set(0.16, 0.14, -0.22);
    group.add(knot);

    const ringMaterial = new THREE.MeshPhysicalMaterial({
      color: warm,
      metalness: 0.48,
      roughness: 0.24,
      clearcoat: 1,
    });
    const haloOne = new THREE.Mesh(
      new THREE.TorusGeometry(1.56, 0.012, 10, 200),
      ringMaterial,
    );
    haloOne.rotation.set(0.94, 0.33, 0.2);
    group.add(haloOne);

    const haloTwo = new THREE.Mesh(
      new THREE.TorusGeometry(1.31, 0.007, 8, 180),
      new THREE.MeshStandardMaterial({
        color: "#e8e2d5",
        metalness: 0.78,
        roughness: 0.25,
        transparent: true,
        opacity: 0.72,
      }),
    );
    haloTwo.rotation.set(-0.62, 0.74, 1.14);
    group.add(haloTwo);

    const beadGeometry = new THREE.SphereGeometry(0.045, 20, 16);
    const beadMaterial = new THREE.MeshPhysicalMaterial({
      color: "#f0ece4",
      metalness: 0.32,
      roughness: 0.18,
      clearcoat: 1,
    });
    const bead = new THREE.Mesh(beadGeometry, beadMaterial);
    bead.position.set(1.37, 0.57, 0.32);
    group.add(bead);

    const backLight = new THREE.PointLight("#f5f0e6", 65, 18, 2);
    backLight.position.set(-2.7, 2.5, 4.4);
    scene.add(backLight);
    const softLight = new THREE.PointLight("#c6a77e", 42, 18, 2);
    softLight.position.set(3.4, -1.8, 3.2);
    scene.add(softLight);
    const rimLight = new THREE.PointLight("#c2d2da", 32, 16, 2);
    rimLight.position.set(-0.4, 2.2, -3.5);
    scene.add(rimLight);
    scene.add(new THREE.AmbientLight("#9a9388", 0.76));

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const timer = new THREE.Timer();
    timer.connect(document);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let stopped = false;

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / Math.max(height, 1);
      camera.position.z = width < 420 ? 6.2 : width < 720 ? 5.9 : 5.4;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 720 ? 1.25 : 1.65));
      renderer.setSize(width, height, false);
      group.scale.setScalar(width < 420 ? 0.56 : width < 720 ? 0.66 : width < 1050 ? 0.9 : 1);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.62;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.42;
    };

    const render = () => {
      if (stopped) return;
      timer.update();
      const elapsed = timer.getElapsed();
      target.x += (pointer.y * 0.44 - target.x) * 0.035;
      target.y += (pointer.x * 0.58 - target.y) * 0.035;
      if (!reducedMotion) {
        group.rotation.x = target.x + Math.sin(elapsed * 0.22) * 0.035;
        group.rotation.y = elapsed * 0.11 + target.y;
        group.rotation.z = Math.sin(elapsed * 0.18) * 0.035;
        haloOne.rotation.z += 0.0009;
        haloTwo.rotation.x += 0.0007;
        bead.position.y = 0.57 + Math.sin(elapsed * 0.75) * 0.055;
      }
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      stopped = document.visibilityState === "hidden";
      if (!stopped && !frame) frame = window.requestAnimationFrame(render);
      if (stopped && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    render();

    return () => {
      stopped = true;
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      knotGeometry.dispose();
      knotMaterial.dispose();
      haloOne.geometry.dispose();
      haloOne.material.dispose();
      haloTwo.geometry.dispose();
      (haloTwo.material as THREE.Material).dispose();
      beadGeometry.dispose();
      beadMaterial.dispose();
      timer.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="three-mark" data-cursor="TURN" aria-label="A slowly turning sculptural monogram">
      <div className="three-mark-fallback" aria-hidden="true">MV</div>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
