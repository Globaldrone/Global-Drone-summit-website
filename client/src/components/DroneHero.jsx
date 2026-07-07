'use client';

import { Suspense, useCallback, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import DroneModel from './DroneModel';
import DroneLabels from './DroneLabels';
import DroneExplodeAnimation from './DroneExplodeAnimation';

/**
 * Composes the full interactive drone scene: model + lighting + bloom +
 * automatic explode/label cycle + soft contact shadow. This is the only
 * component HeroSection needs to mount for the drone visual.
 */
export default function DroneHero({ className = '', scale = 2.6 }) {
  const [sceneRoot, setSceneRoot] = useState(null);
  const handleJointsReady = useCallback((scene) => setSceneRoot(scene), []);

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.3, 7], fov: 40 }}
      >
        {/* Neutral + rim lighting so metallic surfaces and original PBR
            textures read correctly, with a blue/cyan accent for mood.
            (Deliberately not using drei's <Environment> HDR presets here —
            they fetch from an external CDN at runtime, which is an
            unnecessary network dependency and failure point for a
            core hero visual.) */}
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 3]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-5, 1, -4]} intensity={1.1} color="#00E5FF" />
        <directionalLight position={[0, -3, 2]} intensity={0.4} color="#008BFF" />
        <pointLight position={[2, 2, 4]} intensity={0.5} color="#00FF88" />

        <Suspense fallback={null}>
          <DroneExplodeAnimation>
            {({ exploded, labelsVisible }) => (
              <>
                <DroneModel scale={scale} exploded={exploded} onJointsReady={handleJointsReady} />
                <DroneLabels scene={sceneRoot} visible={labelsVisible} />
              </>
            )}
          </DroneExplodeAnimation>

          <ContactShadows
            position={[0, -1.9, 0]}
            opacity={0.4}
            scale={12}
            blur={2.6}
            far={4}
            color="#008BFF"
          />
        </Suspense>

        <EffectComposer>
          <Bloom
            intensity={0.6}
            luminanceThreshold={0.25}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
