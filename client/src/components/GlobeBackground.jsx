'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simple connection arcs
const CONNECTION_PAIRS = [
  [[0.5, 0.9], [1.1, -1.4]],
  [[0.9, -0.3], [0.4, 2.1]],
];

function sphericalPoint(radius, theta, phi) {
  return new THREE.Vector3(
    radius * Math.sin(theta) * Math.cos(phi),
    radius * Math.cos(theta),
    radius * Math.sin(theta) * Math.sin(phi)
  );
}

function ConnectionArc({ radius, from, to }) {
  const dotRef = useRef();
  
  const curve = useMemo(() => {
    const start = sphericalPoint(radius, ...from);
    const end = sphericalPoint(radius, ...to);
    const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.2);
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [radius, from, to]);

  const points = useMemo(() => curve.getPoints(24), [curve]);
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame(({ clock }) => {
    if (!dotRef.current) return;
    const t = (clock.getElapsedTime() * 0.08) % 1;
    dotRef.current.position.copy(curve.getPointAt(t));
  });

  return (
    <group>
      <line geometry={geometry}>
        <lineBasicMaterial color="#00E5FF" transparent opacity={0.12} />
      </line>
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.015, 6, 6]} />
        <meshBasicMaterial color="#00FF88" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function Globe() {
  const groupRef = useRef();
  const wireRef = useRef();
  const radius = 2.5;

  // Sparse particles
  const points = useMemo(() => {
    const pts = [];
    const count = 250;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      pts.push(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );
    }
    return new Float32Array(pts);
  }, [radius]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.008;
    }
    if (wireRef.current) {
      wireRef.current.material.opacity = 0.06 + Math.sin(state.clock.elapsedTime * 0.3) * 0.015;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[radius, 28, 20]} />
        <meshBasicMaterial color="#008BFF" wireframe transparent opacity={0.06} />
      </mesh>

      {/* Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#00E5FF"
          size={0.012}
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Single ring */}
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[radius * 1.1, 0.002, 6, 60]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.1} />
      </mesh>

      {/* Arcs */}
      {CONNECTION_PAIRS.map((pair, i) => (
        <ConnectionArc key={i} radius={radius * 1.01} from={pair[0]} to={pair[1]} />
      ))}
    </group>
  );
}

export default function GlobeBackground({ className = '' }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1]}
        gl={{ alpha: true, antialias: false }}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.1} />
        <Globe />
      </Canvas>
    </div>
  );
}