'use client';

import { Suspense, useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  useGLTF, 
  useAnimations, 
  OrbitControls, 
  ContactShadows,
  Html,
  Center,
  Environment
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// ═══════════════════════════════════════════════════════════════════════════
// ANNOTATION POINTS - Actual 3D coordinates on the drone model
// ═══════════════════════════════════════════════════════════════════════════
const ANNOTATIONS = [
  { 
    id: 'camera',
    joint: 'camera_jnt.56_56',
    name: 'Front Camera System',
    description: '4K Ultra HD imaging with gimbal stabilization',
    offset: [0, -0.1, 0.3]
  },
  { 
    id: 'gps',
    joint: 'top_board_jnt.84_84',
    name: 'GPS Module',
    description: 'Precision satellite navigation system',
    offset: [0, 0.2, 0]
  },
  { 
    id: 'motor1',
    joint: 'motor_1_jnt.26_26',
    name: 'Brushless Motor',
    description: 'High efficiency propulsion system',
    offset: [0.1, 0.1, 0]
  },
  { 
    id: 'battery',
    joint: 'battery_jnt.69_69',
    name: 'Battery System',
    description: 'Intelligent flight battery with 45min flight time',
    offset: [0, -0.1, 0]
  },
  { 
    id: 'controller',
    joint: 'upper_body_jnt.64_64',
    name: 'Flight Controller',
    description: 'AI-powered autonomous flight control',
    offset: [0, 0.15, 0]
  },
  { 
    id: 'sensor',
    joint: 'bottom_venting_jnt.71_71',
    name: 'Obstacle Detection',
    description: '360° obstacle avoidance sensors',
    offset: [0, -0.15, 0]
  },
  { 
    id: 'prop',
    joint: 'prop_motor_base_1_jnt.5_5',
    name: 'Carbon Fiber Propeller',
    description: 'Low-noise aerodynamic design',
    offset: [0, 0.2, 0]
  },
  { 
    id: 'ai',
    joint: 'receiver_jnt.67_67',
    name: 'AI Vision Sensor',
    description: 'Machine learning navigation chip',
    offset: [0, 0, 0.1]
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// 3D ANNOTATION MARKER - Attaches to actual model coordinates
// ═══════════════════════════════════════════════════════════════════════════
function AnnotationMarker({ joint, name, description, offset, scene, activeId, onSelect, id, showLabels }) {
  const markerRef = useRef();
  const [worldPos] = useState(() => new THREE.Vector3());
  const [isHovered, setIsHovered] = useState(false);
  
  const target = useMemo(() => scene?.getObjectByName(joint), [scene, joint]);

  useFrame(() => {
    if (!target || !markerRef.current) return;
    target.getWorldPosition(worldPos);
    markerRef.current.position.set(
      worldPos.x + offset[0],
      worldPos.y + offset[1],
      worldPos.z + offset[2]
    );
  });

  if (!target) return null;

  const isActive = activeId === id;

  return (
    <group ref={markerRef}>
      {/* Glowing dot marker */}
      <mesh 
        onClick={(e) => { e.stopPropagation(); onSelect(isActive ? null : id); }}
        onPointerOver={() => setIsHovered(true)}
        onPointerOut={() => setIsHovered(false)}
      >
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial 
          color={isActive ? "#00FF88" : "#00E5FF"} 
          transparent 
          opacity={isHovered || isActive ? 1 : 0.8}
        />
      </mesh>
      
      {/* Outer glow ring */}
      <mesh scale={isHovered || isActive ? 2 : 1.5}>
        <ringGeometry args={[0.05, 0.07, 32]} />
        <meshBasicMaterial 
          color="#00E5FF" 
          transparent 
          opacity={isHovered || isActive ? 0.7 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Label - Always visible when showLabels is true */}
      {showLabels && (
        <Html
          position={[0, 0.18, 0]}
          center
          distanceFactor={7}
          style={{ pointerEvents: isActive ? 'auto' : 'none' }}
        >
          <div 
            className={`
              px-2.5 py-1.5 
              bg-midnight-black/80 
              backdrop-blur-md
              border border-cyber-cyan/50 
              rounded-sm
              min-w-[120px] max-w-[160px]
              transition-all duration-300
              cursor-pointer
              ${isActive ? 'scale-105 border-drone-green/70' : 'hover:border-cyber-cyan/70'}
            `}
            style={{
              boxShadow: isActive 
                ? '0 0 25px rgba(0,255,136,0.3)' 
                : '0 0 15px rgba(0,229,255,0.2)',
            }}
            onClick={() => onSelect(isActive ? null : id)}
          >
            <div className="flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-drone-green' : 'bg-cyber-cyan'} animate-pulse`} />
              <span className="font-space-mono text-[9px] text-cyber-cyan uppercase tracking-wider font-medium">
                {name}
              </span>
            </div>
            {isActive && (
              <p className="font-rajdhani text-[10px] text-steel-gray leading-tight mt-1">
                {description}
              </p>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// INTERACTIVE DRONE MODEL
// ═══════════════════════════════════════════════════════════════════════════
function DroneModel({ scale = 2.8, exploded, showLabels, activeAnnotation, onAnnotationSelect }) {
  const group = useRef();
  const { scene, animations } = useGLTF('/drone.glb');
  const { actions } = useAnimations(animations, group);

  const ledRefs = useRef([]);
  
  // Motor joints for propeller rotation and LEDs
  const motorJoints = useMemo(() => {
    return [
      'motor_1_jnt.26_26',
      'motor_2_jnt.28_28',
      'motor_3_jnt.31_31',
      'motor_4_jnt.32_32',
    ].map(name => scene.getObjectByName(name)).filter(Boolean);
  }, [scene]);

  const ledVecs = useMemo(() => motorJoints.map(() => new THREE.Vector3()), [motorJoints]);

  // Control explode animation
  useEffect(() => {
    const action = actions?.exploded_view;
    if (!action) return;

    action.clampWhenFinished = true;
    action.loop = THREE.LoopOnce;

    if (exploded) {
      action.time = 0;
      action.timeScale = 1;
      action.play();
    } else {
      action.time = action.getClip().duration;
      action.timeScale = -1;
      action.play();
    }
  }, [exploded, actions]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Propeller rotation - ALWAYS spinning
    if (motorJoints.length > 0) {
      motorJoints.forEach((joint, i) => {
        if (joint) joint.rotation.y += delta * (10 + i * 0.5);
      });
    }

    // LED glow animation
    ledRefs.current.forEach((ref, i) => {
      if (!ref || !motorJoints[i]) return;
      motorJoints[i].getWorldPosition(ledVecs[i]);
      ref.position.copy(ledVecs[i]);
      ref.material.opacity = 0.5 + Math.sin(t * 3 + i) * 0.3;
    });
  });

  return (
    <group ref={group}>
      {/* Centered drone model */}
      <Center>
        <primitive object={scene} scale={scale} />
      </Center>

      {/* LED lights on motors */}
      {motorJoints.map((_, i) => (
        <mesh key={i} ref={(el) => (ledRefs.current[i] = el)}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial 
            color="#00E5FF" 
            transparent 
            opacity={0.6}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* 3D Annotation Markers */}
      {ANNOTATIONS.map((anno) => (
        <AnnotationMarker
          key={anno.id}
          {...anno}
          scene={scene}
          activeId={activeAnnotation}
          onSelect={onAnnotationSelect}
          showLabels={showLabels}
        />
      ))}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CONTROLS UI - Minimal HUD buttons
// ═══════════════════════════════════════════════════════════════════════════
function ControlsUI({ exploded, onExplodedToggle, autoRotate, onAutoRotateToggle, onReset }) {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
      {/* Reset View */}
      <button
        onClick={onReset}
        className="px-3 py-1.5 bg-midnight-black/70 backdrop-blur-sm border border-cyber-cyan/30 rounded-sm
                   font-space-mono text-[10px] text-cyber-cyan uppercase tracking-wider
                   hover:bg-cyber-cyan/10 hover:border-cyber-cyan/50 transition-all"
      >
        Reset View
      </button>

      {/* Exploded View Toggle */}
      <button
        onClick={onExplodedToggle}
        className={`px-3 py-1.5 backdrop-blur-sm border rounded-sm
                   font-space-mono text-[10px] uppercase tracking-wider transition-all
                   ${exploded 
                     ? 'bg-drone-green/20 border-drone-green/60 text-drone-green' 
                     : 'bg-midnight-black/70 border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10'
                   }`}
      >
        {exploded ? 'Assemble Drone' : 'Explore Components'}
      </button>

      {/* Auto Rotate Toggle */}
      <button
        onClick={onAutoRotateToggle}
        className={`px-3 py-1.5 backdrop-blur-sm border rounded-sm
                   font-space-mono text-[10px] uppercase tracking-wider transition-all
                   ${autoRotate 
                     ? 'bg-drone-green/20 border-drone-green/60 text-drone-green' 
                     : 'bg-midnight-black/70 border-steel-gray/30 text-steel-gray hover:bg-steel-gray/10'
                   }`}
      >
        Auto Rotate {autoRotate ? 'ON' : 'OFF'}
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// INTERACTION HINT
// ═══════════════════════════════════════════════════════════════════════════
function InteractionHint() {
  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
      <div className="flex items-center gap-3 px-3 py-1.5 bg-midnight-black/50 backdrop-blur-sm rounded-full border border-white/10">
        <span className="font-space-mono text-[9px] text-steel-gray/70 tracking-wider">
          🖱️ Drag to rotate
        </span>
        <span className="w-px h-3 bg-steel-gray/30" />
        <span className="font-space-mono text-[9px] text-steel-gray/70 tracking-wider">
          🔍 Scroll to zoom
        </span>
        <span className="w-px h-3 bg-steel-gray/30" />
        <span className="font-space-mono text-[9px] text-steel-gray/70 tracking-wider">
          👆 Click markers
        </span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN DRONE HERO COMPONENT
// ═══════════════════════════════════════════════════════════════════════════
export default function DroneHero({ className = '' }) {
  const controlsRef = useRef();
  const [exploded, setExploded] = useState(true); // Start exploded
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeAnnotation, setActiveAnnotation] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);

  // Always show labels (or only when exploded if you prefer)
  const showLabels = true;

  // Handle reset view
  const handleReset = useCallback(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
    setActiveAnnotation(null);
  }, []);

  // Handle exploded toggle
  const handleExplodedToggle = useCallback(() => {
    setExploded(prev => !prev);
    if (!exploded) {
      setAutoRotate(false); // Stop auto rotate when exploring
    }
  }, [exploded]);

  // Handle auto rotate toggle
  const handleAutoRotateToggle = useCallback(() => {
    setAutoRotate(prev => !prev);
  }, []);

  // Pause auto rotate during user interaction
  const handleInteractionStart = useCallback(() => {
    setIsInteracting(true);
  }, []);

  const handleInteractionEnd = useCallback(() => {
    setIsInteracting(false);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Interaction Hint */}
      <InteractionHint />

      {/* Controls UI */}
      <ControlsUI
        exploded={exploded}
        onExplodedToggle={handleExplodedToggle}
        autoRotate={autoRotate}
        onAutoRotateToggle={handleAutoRotateToggle}
        onReset={handleReset}
      />

      {/* 3D Canvas */}
      <Canvas
        dpr={[1, 2]}
        gl={{ 
          alpha: true, 
          antialias: true, 
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        camera={{ 
          position: [4, 2, 5], 
          fov: 40,
          near: 0.1,
          far: 100
        }}
        onPointerDown={handleInteractionStart}
        onPointerUp={handleInteractionEnd}
      >
        {/* Orbit Controls - Full interaction */}
        <OrbitControls
          ref={controlsRef}
          enableRotate={true}
          enableZoom={true}
          enablePan={true}
          autoRotate={autoRotate && !isInteracting}
          autoRotateSpeed={0.8}
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={3}
          maxDistance={12}
          minPolarAngle={Math.PI * 0.1}
          maxPolarAngle={Math.PI * 0.85}
          target={[0, 0, 0]}
        />

        {/* Premium Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.0} color="#ffffff" />
        <directionalLight position={[-5, 3, -5]} intensity={0.4} color="#00E5FF" />
        <directionalLight position={[0, -3, 5]} intensity={0.2} color="#008BFF" />
        <pointLight position={[-3, 2, -3]} intensity={0.3} color="#00E5FF" />
        <pointLight position={[3, 2, -3]} intensity={0.3} color="#008BFF" />
        <spotLight position={[0, 8, 0]} angle={0.5} penumbra={1} intensity={0.3} />

        <Suspense fallback={null}>
          <DroneModel
            scale={2.8}
            exploded={exploded}
            showLabels={showLabels}
            activeAnnotation={activeAnnotation}
            onAnnotationSelect={setActiveAnnotation}
          />

          {/* Contact Shadow */}
          <ContactShadows
            position={[0, -1.8, 0]}
            opacity={0.4}
            scale={15}
            blur={2.5}
            far={4}
            color="#004466"
          />
        </Suspense>

        {/* Post-processing */}
        <EffectComposer>
          <Bloom
            intensity={0.35}
            luminanceThreshold={0.35}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

useGLTF.preload('/drone.glb');