'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Approximate lat/long positions (in radians-ish placement) used purely as
// decorative "connection" anchor points on the globe surface — not real
// geographic data, just enough to sell the "global network" motif.
const CONNECTION_PAIRS = [
  [
    [0.5, 0.9],
    [1.1, -1.4],
  ],
  [
    [0.9, -0.3],
    [0.4, 2.1],
  ],
  [
    [1.3, 1.8],
    [0.7, -2.6],
  ],
];

function sphericalPoint(radius, theta, phi) {
  return new THREE.Vector3(
    radius * Math.sin(theta) * Math.cos(phi),
    radius * Math.cos(theta),
    radius * Math.sin(theta) * Math.sin(phi)
  );
}

function ConnectionArc({ radius, from, to }) {
  const dotRef = useRef(null);
  const curve = useMemo(() => {
    const start = sphericalPoint(radius, ...from);
    const end = sphericalPoint(radius, ...to);
    const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.35);
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [radius, from, to]);

  const points = useMemo(() => curve.getPoints(40), [curve]);
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame(({ clock }) => {
    if (!dotRef.current) return;
    const t = (clock.getElapsedTime() * 0.15) % 1;
    const pos = curve.getPointAt(t);
    dotRef.current.position.copy(pos);
  });

  return (
    <group>
      <line geometry={geometry}>
        <lineBasicMaterial color="#00E5FF" transparent opacity={0.35} />
      </line>
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshBasicMaterial color="#00FF88" />
      </mesh>
    </group>
  );
}

function Globe() {
  const groupRef = useRef(null);
  const wireRef = useRef(null);
  const radius = 2.6; // ~18% larger than the previous 2.2 radius

  // Lat/long grid comes for free from a sphere's width/height segments —
  // more segments read clearly as a longitude/latitude wireframe.
  const points = useMemo(() => {
    const pts = [];
    const count = 900;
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
      // Extremely slow rotation — barely perceptible, feels alive not busy
      groupRef.current.rotation.y += delta * 0.025;
    }
    if (wireRef.current) {
      const pulse = 0.16 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
      wireRef.current.material.opacity = pulse;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Thin neon lat/long wireframe */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[radius, 40, 28]} />
        <meshBasicMaterial color="#008BFF" wireframe transparent opacity={0.16} />
      </mesh>

      {/* Glowing particle shell */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#00E5FF"
          size={0.025}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Orbital rings */}
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[radius * 1.28, 0.004, 8, 120]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, 0.4, 0]}>
        <torusGeometry args={[radius * 1.42, 0.003, 8, 120]} />
        <meshBasicMaterial color="#008BFF" transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2.6, -0.6, 0.3]}>
        <torusGeometry args={[radius * 1.55, 0.003, 8, 120]} />
        <meshBasicMaterial color="#00FF88" transparent opacity={0.15} />
      </mesh>

      {/* Animated "continent" connection arcs */}
      {CONNECTION_PAIRS.map((pair, i) => (
        <ConnectionArc key={i} radius={radius * 1.01} from={pair[0]} to={pair[1]} />
      ))}
    </group>
  );
}

function Satellite({ radius }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.12;
    if (ref.current) {
      ref.current.position.set(
        Math.cos(t) * radius * 1.5,
        Math.sin(t * 0.6) * radius * 0.5,
        Math.sin(t) * radius * 1.5
      );
    }
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.06, 0.06, 0.06]} />
      <meshBasicMaterial color="#00FF88" />
    </mesh>
  );
}

export default function GlobeBackground({ className = '' }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.4} />
        <Globe />
        <Satellite radius={2.6} />
      </Canvas>
    </div>
  );
}
