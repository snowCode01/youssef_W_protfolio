import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* Colour palettes are kept in one place so the animated background
   always matches the active theme. */
const PALETTES = {
  dark: {
    bg: 0x09080e,
    ink: 0xf5f3fa,
    surface: 0x151120,
    surface2: 0x261d3a,
    accent: 0xff3d8b,
    accent2: 0x8b5cf6,
    accent3: 0xff9a3d,
    particle: 0xf5f3fa,
    particleOpacity: 0.5,
    canvasOpacity: 0.9,
    ambient: 0.45,
  },
  light: {
    bg: 0xf6f7f4,
    ink: 0x16191d,
    surface: 0xdfe6da,
    surface2: 0xc9d2c4,
    accent: 0x1d4ed8,
    accent2: 0x7c8f76,
    accent3: 0x94a58d,
    particle: 0x6f7d68,
    particleOpacity: 0.3,
    canvasOpacity: 0.38,
    ambient: 0.85,
  },
};

const Background3D = ({ darkMode }) => {
  const canvasRef = useRef(null);
  const palette = darkMode ? PALETTES.dark : PALETTES.light;

  useEffect(() => {
    if (!canvasRef.current) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const colorInk = new THREE.Color(palette.ink);
    const colorSurface = new THREE.Color(palette.surface);
    const colorSurface2 = new THREE.Color(palette.surface2);
    const colorAccent = new THREE.Color(palette.accent);
    const colorAccent2 = new THREE.Color(palette.accent2);
    const colorAccent3 = new THREE.Color(palette.accent3);

    // 2. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, palette.ambient);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(colorInk, 1.8, 100);
    pointLight1.position.set(15, 20, 15);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(colorAccent, 2.4, 100);
    pointLight2.position.set(-20, -15, -10);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(colorAccent2, 2.6, 100);
    pointLight3.position.set(0, -25, 10);
    scene.add(pointLight3);

    // 3. Floating Geometric Objects
    const geometriesGroup = new THREE.Group();
    scene.add(geometriesGroup);

    const shapes = [
      new THREE.IcosahedronGeometry(2.5, 0),
      new THREE.TorusGeometry(3, 0.8, 16, 100),
      new THREE.DodecahedronGeometry(2, 0),
      new THREE.OctahedronGeometry(2.2, 0),
      new THREE.TorusKnotGeometry(2, 0.5, 100, 16),
      new THREE.SphereGeometry(1.8, 32, 32),
    ];

    const accentColors = [colorAccent, colorAccent2, colorAccent3];
    const meshArray = [];
    const count = 22;

    for (let i = 0; i < count; i++) {
      const geomIndex = i % shapes.length;
      const geometry = shapes[geomIndex];

      const isAccent = i % 3 === 0;
      const accentPick = accentColors[i % accentColors.length];

      const material = new THREE.MeshStandardMaterial({
        color: isAccent ? accentPick : i % 2 === 0 ? colorSurface2 : colorSurface,
        metalness: isAccent ? 0.35 : 0.75,
        roughness: isAccent ? 0.25 : 0.45,
        wireframe: i % 5 === 0,
        transparent: true,
        opacity: isAccent ? 0.5 : 0.4,
      });

      const mesh = new THREE.Mesh(geometry, material);

      // Random 3D positions in space
      mesh.position.x = (Math.random() - 0.5) * 60;
      mesh.position.y = (Math.random() - 0.5) * 60;
      mesh.position.z = (Math.random() - 0.5) * 40 - 5;

      mesh.rotation.x = Math.random() * Math.PI;
      mesh.rotation.y = Math.random() * Math.PI;

      const scale = Math.random() * 0.7 + 0.6;
      mesh.scale.set(scale, scale, scale);

      // Custom velocity for floating animation
      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.008,
        rotSpeedY: (Math.random() - 0.5) * 0.008,
      };

      geometriesGroup.add(mesh);
      meshArray.push(mesh);
    }

    // 4. Starfield Particles
    const particleCount = 1200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 120;
      particlePositions[i + 1] = (Math.random() - 0.5) * 120;
      particlePositions[i + 2] = (Math.random() - 0.5) * 80;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: new THREE.Color(palette.particle),
      size: 0.15,
      transparent: true,
      opacity: palette.particleOpacity,
      blending: darkMode ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Mouse Parallax Effect
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 6. Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      targetMouseX += (mouseX - targetMouseX) * 0.05;
      targetMouseY += (mouseY - targetMouseY) * 0.05;

      // Rotate whole geometries group with mouse
      geometriesGroup.rotation.y = targetMouseX * 0.2;
      geometriesGroup.rotation.x = -targetMouseY * 0.2;

      // Animate individual meshes
      meshArray.forEach((mesh) => {
        mesh.rotation.x += mesh.userData.rotSpeedX;
        mesh.rotation.y += mesh.userData.rotSpeedY;

        mesh.position.y += Math.sin(elapsedTime + mesh.position.x) * 0.005;
        mesh.position.x += Math.cos(elapsedTime + mesh.position.y) * 0.003;
      });

      // Rotate particle field slowly
      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.x = elapsedTime * 0.01;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 7. Window Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      // Free GPU resources before rebuilding for the next theme
      meshArray.forEach((mesh) => mesh.material.dispose());
      shapes.forEach((geometry) => geometry.dispose());
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, [darkMode, palette]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 transition-opacity duration-700"
      style={{ opacity: palette.canvasOpacity }}
      aria-hidden="true"
    />
  );
};

export default Background3D;
