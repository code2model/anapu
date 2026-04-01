import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- SETUP ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    const container = containerRef.current;
    container.appendChild(renderer.domElement);

    // --- NEURAL PARTICLES (Cinematic Dust) ---
    const particlesCount = 15000;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);
    const sizeArray = new Float32Array(particlesCount);
    
    const colors = [new THREE.Color('#00f2ff'), new THREE.Color('#ff00f2'), new THREE.Color('#8b00ff')];
    
    for (let i = 0; i < particlesCount; i++) {
        // Position
        posArray[i * 3] = (Math.random() - 0.5) * 10;
        posArray[i * 3 + 1] = (Math.random() - 0.5) * 10;
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 10;
        
        // Color
        const color = colors[Math.floor(Math.random() * colors.length)];
        colorArray[i * 3] = color.r;
        colorArray[i * 3 + 1] = color.g;
        colorArray[i * 3 + 2] = color.b;
        
        // Size
        sizeArray[i] = Math.random();
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizeArray, 1));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.015,
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // --- QUANTUM TORUS (Centerpiece) ---
    const torusGeometry = new THREE.TorusKnotGeometry(0.8, 0.25, 150, 16);
    const torusMaterial = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        wireframe: true,
        transparent: true,
        opacity: 0.1,
        emissive: '#00f2ff',
        emissiveIntensity: 1.5,
        metalness: 1,
        roughness: 0
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(torus);

    // --- NEON GLOW LIGHTS ---
    const pointLight1 = new THREE.PointLight('#00f2ff', 10);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight('#ff00f2', 10);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // --- INTERACTION ENGINE ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX - window.innerWidth / 2) / 1000;
        mouseY = (e.clientY - window.innerHeight / 2) / 1000;
    };
    window.addEventListener('mousemove', onMouseMove);

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let frameId: number;
    
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();
        frameId = requestAnimationFrame(animate);
        
        // Smooth Mouse Follow
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        
        // Scene Dynamics
        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = targetY * 0.2;
        particlesMesh.rotation.z = targetX * 0.2;
        
        torus.rotation.x = elapsedTime * 0.3;
        torus.rotation.y = elapsedTime * 0.2;
        torus.scale.setScalar(1 + Math.sin(elapsedTime) * 0.05);

        // Pulsing Point Lights
        pointLight1.position.x = Math.sin(elapsedTime * 0.5) * 5;
        pointLight2.position.x = Math.cos(elapsedTime * 0.5) * 5;
        
        renderer.render(scene, camera);
    };
    animate();

    // --- RESPONSE ENGINE ---
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- RECURSIVE CLEANUP ---
    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', onMouseMove);
        cancelAnimationFrame(frameId);
        container.removeChild(renderer.domElement);
        renderer.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        torusGeometry.dispose();
        torusMaterial.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-[#060608]">
      <div ref={containerRef} className="w-full h-full" />
      {/* Cinematic Vignette & Grain */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#060608] via-transparent to-[#060608] opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#060608_100%)] opacity-40 pointer-events-none" />
    </div>
  );
}
