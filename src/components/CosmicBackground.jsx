import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';

function Starfield() {
  const ref = useRef();
  
  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 20;
    ref.current.rotation.y -= delta / 25;
  });

  return (
    <group ref={ref} rotation={[0, 0, Math.PI / 4]}>
      <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={2} />
      <Sparkles count={400} scale={150} size={4} speed={0.4} opacity={0.2} color="#8a2be2" />
      <Sparkles count={200} scale={150} size={6} speed={0.2} opacity={0.3} color="#00d2ff" />
    </group>
  );
}

export default function CosmicBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Starfield />
      </Canvas>
      {/* Dynamic blurred orbs in the background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cosmic-primary/20 rounded-full blur-[120px] mix-blend-screen animate-blob pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] bg-cosmic-accent/10 rounded-full blur-[150px] mix-blend-screen animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[40%] bg-purple-900/20 rounded-full blur-[130px] mix-blend-screen animate-blob animation-delay-4000 pointer-events-none" />
    </div>
  );
}
