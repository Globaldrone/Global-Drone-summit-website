'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';

// Maps user-facing component names to the drone's real baked joint names.
// The GLB does not model a few of the requested labels as discrete parts
// (GPS Antenna, Flight Controller, Obstacle Sensors, AI Navigation Unit,
// Electronic Speed Controller), so those are mapped to the closest real
// analogous joint for a plausible, still-accurate exploded presentation.
export const PART_LABELS = [
  { joint: 'camera_jnt.56_56', label: 'Camera Module' },
  { joint: 'camera_base_jnt.58_58', label: '4K Sensor' },
  { joint: 'top_board_jnt.84_84', label: 'GPS Antenna' },
  { joint: 'motor_1_jnt.26_26', label: 'Brushless Motor' },
  { joint: 'motor_3_jnt.31_31', label: 'Brushless Motor' },
  { joint: 'prop_motor_base_1_jnt.5_5', label: 'Electronic Speed Controller' },
  { joint: 'battery_jnt.69_69', label: 'Battery Pack' },
  { joint: 'upper_body_jnt.64_64', label: 'Flight Controller' },
  { joint: 'receiver_jnt.67_67', label: 'AI Navigation Unit' },
  { joint: 'bottom_venting_jnt.71_71', label: 'Obstacle Sensors' },
  { joint: 'leg_1_jnt.47_47', label: 'Landing Gear' },
  { joint: 'leg_3_jnt.49_49', label: 'Landing Gear' },
];

function Label({ target, label, origin, index }) {
  const groupRef = useRef(null);
  const lineRef = useRef(null);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const linePoints = useMemo(() => [new THREE.Vector3(), new THREE.Vector3()], []);

  useFrame(() => {
    if (!target || !groupRef.current) return;
    target.getWorldPosition(worldPos);
    groupRef.current.position.copy(worldPos);

    if (lineRef.current) {
      linePoints[0].copy(origin);
      linePoints[1].copy(worldPos);
      lineRef.current.geometry.setFromPoints(linePoints);
    }
  });

  return (
    <group>
      {/* Animated connection line from drone center to the exploded part */}
      <line ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#00E5FF" transparent opacity={0.4} />
      </line>

      <group ref={groupRef}>
        <Html center distanceFactor={9} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-midnight-black/85 border border-cyber-cyan/40 whitespace-nowrap shadow-[0_0_10px_rgba(0,229,255,0.2)] animate-[labelIn_0.4s_ease-out]"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shrink-0" />
            <span className="font-space-mono text-[10px] text-cyber-cyan tracking-wide">
              {label}
            </span>
          </div>
        </Html>
      </group>
    </group>
  );
}

/**
 * Renders floating HUD labels for each exploded drone part, with an
 * animated connector line back to the drone's center. Only visible
 * while `visible` is true (driven by the explode cycle).
 */
export default function DroneLabels({ scene, visible, origin = new THREE.Vector3(0, 0, 0) }) {
  const targets = useMemo(() => {
    if (!scene) return [];
    return PART_LABELS.map((p) => ({
      label: p.label,
      target: scene.getObjectByName(p.joint),
    })).filter((p) => p.target);
  }, [scene]);

  if (!visible) return null;

  return (
    <>
      {targets.map(({ target, label }, i) => (
        <Label key={`${label}-${i}`} target={target} label={label} origin={origin} index={i} />
      ))}
    </>
  );
}
