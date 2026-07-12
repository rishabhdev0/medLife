import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { RoundedBox, Html } from '@react-three/drei';
import { StylizedCharacter } from './StylizedCharacter';

function Loader() {
  return (
    <Html center>
      <div
        style={{
          fontFamily: 'Nunito, sans-serif',
          fontWeight: 800,
          color: 'var(--peach-deep)',
          background: 'white',
          padding: '8px 14px',
          border: '3px solid var(--line)',
          borderRadius: 'var(--r-pill)',
          fontSize: 12,
        }}
      >
        Loading…
      </div>
    </Html>
  );
}

function Desk() {
  return (
    <group position={[0, 0, -0.4]}>
      {/* desk top */}
      <RoundedBox args={[2.2, 0.08, 0.7]} radius={0.02} position={[0, 0.92, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#9a8060" roughness={0.6} />
      </RoundedBox>
      {/* desk front panel */}
      <RoundedBox args={[2.1, 0.85, 0.05]} radius={0.03} position={[0, 0.47, 0.32]} castShadow>
        <meshStandardMaterial color="#7fb8ab" roughness={0.65} />
      </RoundedBox>
      {/* legs */}
      {[-1.0, 1.0].map((x, i) => (
        <mesh key={i} position={[x, 0.44, -0.28]} castShadow>
          <boxGeometry args={[0.08, 0.88, 0.08]} />
          <meshStandardMaterial color="#4a3a2a" />
        </mesh>
      ))}
      {/* little nameplate */}
      <RoundedBox args={[0.5, 0.14, 0.02]} radius={0.02} position={[0, 0.99, -0.05]} castShadow>
        <meshStandardMaterial color="#fbf7ec" />
      </RoundedBox>
    </group>
  );
}

function Bench() {
  return (
    <group position={[1.35, 0, 0.55]} rotation={[0, -0.5, 0]}>
      <RoundedBox args={[1.0, 0.42, 0.5]} radius={0.05} position={[0, 0.21, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#c8b89a" roughness={0.7} />
      </RoundedBox>
      <RoundedBox args={[1.0, 0.5, 0.1]} radius={0.05} position={[0, 0.65, -0.2]} castShadow>
        <meshStandardMaterial color="#c8b89a" roughness={0.7} />
      </RoundedBox>
      {[-0.4, 0.4].map((x, i) => (
        <mesh key={i} position={[x, 0.05, 0]} castShadow>
          <boxGeometry args={[0.08, 0.1, 0.4]} />
          <meshStandardMaterial color="#4a3a2a" />
        </mesh>
      ))}
    </group>
  );
}

function Room() {
  return (
    <>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#eef4f2" roughness={0.9} />
      </mesh>
      {/* back wall */}
      <mesh position={[0, 1.5, -1.6]} receiveShadow>
        <planeGeometry args={[8, 3]} />
        <meshStandardMaterial color="#f2f8f6" roughness={0.95} />
      </mesh>
    </>
  );
}

export function ReceptionScene() {
  return (
    <div style={{ width: '100%', height: 360, position: 'relative' }}>
      <Canvas
        shadows
        camera={{ position: [0, 1.55, 2.6], fov: 42 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.7} color="#ffffff" />
        <hemisphereLight args={['#f6f0e4', '#a89a84', 0.6]} />
        <directionalLight position={[2, 4, 3]} intensity={0.6} color="#eef7f4" castShadow />
        <pointLight position={[-1.5, 2, 1]} intensity={0.4} distance={6} color="#ffe4b8" />

        <Suspense fallback={<Loader />}>
          <Room />
          <Desk />
          <Bench />

          {/* Receptionist — standing behind the desk */}
          <StylizedCharacter
            pose="standing"
            gender="F"
            age={34}
            seed="reception-desk-01"
            position={[0, 0, -0.85]}
            rotationY={0}
            expression="neutral"
          />

          {/* Patient — seated on the bench, waiting */}
          <StylizedCharacter
            pose="sitting"
            gender="M"
            age={45}
            seed="bench-patient-01"
            position={[1.35, 0, 0.4]}
            rotationY={2.6}
            expression="anxious"
            lookAtCamera
          />
        </Suspense>
      </Canvas>
    </div>
  );
}