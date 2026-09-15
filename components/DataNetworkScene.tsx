'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { useTheme } from 'next-themes';

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => {};

export function DataNetworkScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasWebGL = useSyncExternalStore(
    emptySubscribe,
    () => checkWebGLSupport(),
    () => true
  );
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!containerRef.current || !hasWebGL) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = containerRef.current;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const isDark = resolvedTheme !== 'light';

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 230;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for the entire rotating data mesh
    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    const nodeCount = 38;
    const radius = 64;
    const nodePositions: THREE.Vector3[] = [];

    // Spherical fibonacci distribution
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const pos = new THREE.Vector3(
        x * radius * (0.88 + Math.sin(i * 1.3) * 0.12),
        y * radius * (0.88 + Math.cos(i * 1.3) * 0.12),
        z * radius * (0.88 + Math.sin(i * 2.1) * 0.12)
      );
      nodePositions.push(pos);
    }

    // Node spheres geometry
    const sphereGeometry = new THREE.SphereGeometry(1.6, 12, 12);
    const nodeColor = isDark ? 0x38bdf8 : 0x0284c7; // cyan / cobalt
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: nodeColor });

    nodePositions.forEach((pos) => {
      const mesh = new THREE.Mesh(sphereGeometry, nodeMaterial);
      mesh.position.copy(pos);
      networkGroup.add(mesh);
    });

    // Orbital rings
    const ringGeometry = new THREE.RingGeometry(radius * 0.72, radius * 0.73, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: isDark ? 0x0ea5e9 : 0x0284c7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: isDark ? 0.22 : 0.35,
    });

    const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
    ring1.rotation.x = Math.PI / 3;
    networkGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeometry, ringMaterial);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.z = Math.PI / 6;
    networkGroup.add(ring2);

    // Connecting lines between nearby nodes
    const maxDistance = 40;
    const linePositions: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < maxDistance) {
          linePositions.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );
        }
      }
    }

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0369a1,
      transparent: true,
      opacity: isDark ? 0.32 : 0.42,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    networkGroup.add(linesMesh);

    // Flowing data particle nodes
    const packetCount = 24;
    const packetPositions = new Float32Array(packetCount * 3);
    for (let i = 0; i < packetCount * 3; i += 3) {
      const idx = Math.floor(Math.random() * nodeCount);
      packetPositions[i] = nodePositions[idx].x;
      packetPositions[i + 1] = nodePositions[idx].y;
      packetPositions[i + 2] = nodePositions[idx].z;
    }
    const packetGeometry = new THREE.BufferGeometry();
    packetGeometry.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    const packetMaterial = new THREE.PointsMaterial({
      color: isDark ? 0x67e8f9 : 0x0284c7,
      size: 3.2,
      transparent: true,
      opacity: 0.9,
    });
    const packetPoints = new THREE.Points(packetGeometry, packetMaterial);
    networkGroup.add(packetPoints);

    // Mouse tilt interaction
    let targetRotationX = 0.2;
    let targetRotationY = 0.3;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      targetRotationY = mouseX * 0.7;
      targetRotationX = -mouseY * 0.5;
    };

    container.addEventListener('mousemove', onMouseMove);

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        networkGroup.rotation.y += (targetRotationY + elapsedTime * 0.1 - networkGroup.rotation.y) * 0.04;
        networkGroup.rotation.x += (targetRotationX + Math.sin(elapsedTime * 0.2) * 0.08 - networkGroup.rotation.x) * 0.04;

        ring1.rotation.z += 0.003;
        ring2.rotation.z -= 0.0025;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onMouseMove);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      sphereGeometry.dispose();
      linesGeometry.dispose();
      ringGeometry.dispose();
      packetGeometry.dispose();
    };
  }, [hasWebGL, resolvedTheme]);

  return (
    <div className="relative w-full h-[360px] sm:h-[400px] lg:h-[440px] flex items-center justify-center select-none overflow-hidden">
      {/* 3D Canvas */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}
      />

      {/* Decorative Radial Backdrop */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12)_0,transparent_70%)]" />

      {/* Bottom Subtitle / Interaction Badge */}
      <div className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-auto pointer-events-none flex items-center justify-between sm:justify-start gap-2.5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span className="font-mono text-cyan-600 dark:text-cyan-400 font-medium">Interactive Data Mesh</span>
        </div>
        <span className="text-slate-400 dark:text-slate-600">•</span>
        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">Drag to rotate</span>
      </div>

      {!hasWebGL && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-100 dark:bg-slate-950/80 backdrop-blur">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-2 font-mono text-lg font-bold">
            ∑
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-200">Data Architecture & Analytics</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
            Connecting SQL Server, Power BI, Python workflows, and municipal data.
          </p>
        </div>
      )}
    </div>
  );
}
