import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function DocumentScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    containerRef.current.appendChild(renderer.domElement);

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight('#00f2ff', 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight('#8b00ff', 20);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // --- DOCUMENTS (Floating Pages) ---
    const pageGroup = new THREE.Group();
    scene.add(pageGroup);

    const createPage = (x: number, y: number, z: number, rotation: number) => {
      const geometry = new THREE.PlaneGeometry(1.6, 2.2); // A4 ratio approx
      const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide,
        roughness: 0.1,
        metalness: 0.1,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rotation;
      mesh.rotation.x = Math.random() * 0.2;
      
      // Wireframe overlay for a "tech" feel but clearly document-shaped
      const wireframe = new THREE.WireframeGeometry(geometry);
      const line = new THREE.LineSegments(wireframe);
      line.material = new THREE.LineBasicMaterial({ color: 0x00f2ff, transparent: true, opacity: 0.2 });
      mesh.add(line);

      return mesh;
    };

    const pages: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4 - 2;
      const rot = (Math.random() - 0.5) * 1;
      const page = createPage(x, y, z, rot);
      pageGroup.add(page);
      pages.push(page);
    }

    // --- PARTICLES ---
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      posArray[i * 3] = (Math.random() - 0.5) * 20;
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 20;
      posArray[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.015,
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // --- ANIMATION ---
    const clock = new THREE.Clock();
    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 100;
      mouseY = (e.clientY - window.innerHeight / 2) / 100;
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      pages.forEach((page, i) => {
        page.position.y += Math.sin(elapsedTime + i) * 0.002;
        page.rotation.z += Math.cos(elapsedTime * 0.5 + i) * 0.001;
      });

      pageGroup.rotation.x += (mouseY * 0.05 - pageGroup.rotation.x) * 0.05;
      pageGroup.rotation.y += (mouseX * 0.05 - pageGroup.rotation.y) * 0.05;

      particlesMesh.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
