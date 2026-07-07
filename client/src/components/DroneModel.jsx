'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

// Real motor joint world positions (read from the GLB skeleton) used to
// anchor the LED glow points and blinking navigation lights.
const MOTOR_JOINTS = [
  'motor_1_jnt.26_26',
  'motor_2_jnt.28_28',
  'motor_3_jnt.31_31',
  'motor_4_jnt.32_32',
];
const CAMERA_JOINT = 'camera_jnt.56_56';

/**
 * Renders the drone with cinematic idle motion: gentle vertical float,
 * a slow left-right drift, continuous propeller rotation, blinking
 * navigation lights, and a soft mouse-driven parallax tilt.
 *
 * The baked "exploded_view" clip is driven manually (not autoplayed) so
 * the resting frame always shows the fully assembled drone with its
 * original PBR textures.
 */
export default function DroneModel({
  scale = 2.2,
  exploded = false,
  mouseInfluence = 0.12,
  onJointsReady,
}) {
  const group = useRef(null);
  const floatGroup = useRef(null);
  const { scene, animations } = useGLTF('/drone.glb');
  const { actions } = useAnimations(animations, group);
  const { viewport } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  const ledRefs = useRef([]);
  const navLightRef = useRef(null);

  const motorTargets = useMemo(() => {
    return MOTOR_JOINTS.map((name) => scene.getObjectByName(name)).filter(Boolean);
  }, [scene]);
  const cameraTarget = useMemo(() => scene.getObjectByName(CAMERA_JOINT), [scene]);

  useEffect(() => {
    if (onJointsReady) {
      onJointsReady(scene);
    }
  }, [scene, onJointsReady]);

  // Drive the baked explode clip forward/backward on demand instead of
  // autoplaying every clip in the file.
  useEffect(() => {
    const action = actions.exploded_view;
    if (!action) return;

    action.clampWhenFinished = true;
    action.loop = THREE.LoopOnce;

    if (exploded) {
      action.time = 0;
      action.timeScale = 1;
    } else {
      action.time = action.getClip().duration;
      action.timeScale = -1;
    }
    action.play();
  }, [exploded, actions]);

  // Track normalized pointer position across the whole viewport so the
  // drone reacts even when the cursor is outside its own canvas bounds.
  useEffect(() => {
    const handlePointerMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const ledVecs = useMemo(() => motorTargets.map(() => new THREE.Vector3()), [motorTargets]);
  const camVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // --- Cinematic idle motion (does not run while exploded, to avoid
    // fighting with the explode animation's own joint transforms) ---
    if (floatGroup.current) {
      const bobY = Math.sin(t * 0.7) * 0.18;
      const driftX = Math.sin(t * 0.35) * 0.25;
      floatGroup.current.position.y = bobY;
      floatGroup.current.position.x = driftX;

      // Mouse parallax: slight rotation toward the cursor, smoothly eased
      const targetRotY = pointer.current.x * mouseInfluence * 2;
      const targetRotX = -pointer.current.y * mouseInfluence;
      const ease = 1 - Math.pow(0.0001, delta);
      floatGroup.current.rotation.y += (targetRotY - floatGroup.current.rotation.y) * ease;
      floatGroup.current.rotation.x += (targetRotX - floatGroup.current.rotation.x) * ease;
    }

    // --- Continuous propeller rotation (independent of baked clips so
    // it never stops, even at rest) ---
    if (!exploded) {
      motorTargets.forEach((joint, i) => {
        joint.rotation.y += delta * (10 + i * 0.5);
      });
    }

    // --- Blinking navigation light ---
    if (navLightRef.current) {
      const blink = Math.sin(t * 6) > 0.7 ? 1 : 0.15;
      navLightRef.current.material.opacity = blink;
    }

    // --- LED glow pulse on each motor ---
    ledRefs.current.forEach((ref, i) => {
      if (!ref || !motorTargets[i]) return;
      motorTargets[i].getWorldPosition(ledVecs[i]);
      ref.position.copy(ledVecs[i]);
      const pulse = 0.5 + Math.sin(t * 3 + i) * 0.3;
      ref.material.opacity = pulse;
    });
  });

  return (
    <group ref={floatGroup}>
      <group ref={group}>
        <primitive object={scene} scale={scale} />
      </group>

      {/* Soft blue LED glow points at each motor */}
      {motorTargets.map((_, i) => (
        <mesh key={i} ref={(el) => (ledRefs.current[i] = el)}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Blinking red/white navigation light near the camera gimbal */}
      {cameraTarget && (
        <mesh
          ref={navLightRef}
          position={[
            cameraTarget.position.x * scale,
            cameraTarget.position.y * scale + 0.3,
            cameraTarget.position.z * scale,
          ]}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#ff3b3b" transparent opacity={1} />
        </mesh>
      )}
    </group>
  );
}

useGLTF.preload('/drone.glb');
