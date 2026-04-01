import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

export default function EntranceExperience({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState('INITIALIZING NEURAL CORE...');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- NEURAL SEED (The Torus Knot) ---
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 200, 32);
    const material = new THREE.MeshStandardMaterial({
      color: '#3b82f6', // Neon Blue
      wireframe: true,
      transparent: true,
      opacity: 0,
      emissive: '#3b82f6',
      emissiveIntensity: 2
    });
    const torus = new THREE.Mesh(geometry, material);
    scene.add(torus);

    // --- PARTICLES ---
    const particles = new THREE.Points(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(5000 * 3).map(() => (Math.random() - 0.5) * 15), 3)),
      new THREE.PointsMaterial({ size: 0.02, color: '#6366f1', transparent: true, opacity: 0.5 })
    );
    scene.add(particles);

    const light = new THREE.PointLight('#ffffff', 100);
    light.position.set(2, 2, 5);
    scene.add(light);

    // --- GSAP CINEMATIC TIMELINE ---
    const tl = gsap.timeline({
      onUpdate: () => setProgress(Math.floor(tl.progress() * 100)),
      onComplete: () => {
        gsap.to(containerRef.current, {
           opacity: 0,
           scale: 1.1,
           duration: 1.5,
           ease: "power4.inOut",
           onComplete
        });
      }
    });

    // Phase 1: Mesh Materialization
    tl.to(material, { opacity: 0.4, duration: 2, ease: "power2.inOut" })
      .to(camera.position, { z: 3, duration: 4, ease: "expo.inOut" }, 0)
      .add(() => setStatus('ARCHITECTING NEURAL SYNC...'), 1);

    // Phase 2: Quantum Spin
    tl.to(torus.rotation, { x: Math.PI * 2, y: Math.PI * 2, duration: 5, ease: "none" }, 2)
      .add(() => setStatus('VALIDATING ELITE MISSION...'), 2.5);

    // Phase 3: Energy Pulse
    tl.to(material, { emissiveIntensity: 20, opacity: 1, duration: 0.5, yoyo: true, repeat: 3 }, 4)
      .add(() => setStatus('ANAPU CORE ONLINE.'), 4.5);

    // Phase 4: Final Reveal
    tl.to(camera.position, { z: 4, duration: 2, ease: "power4.inOut" }, 5);

    const animate = () => {
      requestAnimationFrame(animate);
      torus.rotation.x += 0.01;
      torus.rotation.y += 0.01;
      particles.rotation.y += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      tl.kill();
      renderer.dispose();
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[1000] bg-[#050505] flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="absolute inset-0 z-0" />
      
      {/* Cinematic UI Overlays */}
      <div className="relative z-10 w-full max-w-xl px-12 space-y-12">
        <div className="space-y-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div 
               key={status}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               className="text-[11px] font-black text-blue-400 uppercase tracking-[0.5em] italic"
            >
              {status}
            </motion.div>
          </AnimatePresence>
          
          <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
             <motion.div 
               className="absolute inset-y-0 left-0 bg-blue-500 shadow-[0_0_15px_#3b82f6]"
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ ease: "linear" }}
             />
          </div>
          
          <div className="flex justify-between items-center text-[8px] font-black text-slate-600 uppercase tracking-[0.3em]">
             <span>L-MODE SEQ: {progress}%</span>
             <span>VERIFYING PRO-X IDENTITY</span>
          </div>
        </div>
      </div>
    </div>
  );
}
