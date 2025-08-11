import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sky, useTexture } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

function Plane() {
  const ref = useRef();
  const propellerRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.position.x = (t * 1.5) % 20 - 10; // left to right looping
    ref.current.position.y = 1 + Math.sin(t * 2) * 0.3; // gentle bob up/down
    ref.current.rotation.z = Math.sin(t) * 0.1;
    if (propellerRef.current) {
      propellerRef.current.rotation.z += 0.3; // spin propeller
    }
  });

  return (
    <group ref={ref} castShadow>
      <mesh>
        <boxGeometry args={[2, 0.4, 3]} />
        <meshStandardMaterial color="#f7f3e3" />
      </mesh>
      {/* Propeller */}
      <mesh ref={propellerRef} position={[0, 0, 1.5]}>
        <boxGeometry args={[0.1, 0.05, 1]} />
        <meshStandardMaterial color="#d43a1a" />
      </mesh>
    </group>
  );
}

function Cloud({ position, scale }) {
  const cloudTexture = useTexture("/cloud.png"); // Load a soft white cloud texture png with transparency

  return (
    <mesh position={position} scale={scale}>
      <planeGeometry args={[5, 3]} />
      <meshBasicMaterial map={cloudTexture} transparent />
    </mesh>
  );
}

export default function WindRisesLanding() {
  const [step, setStep] = useState(0);
  const details = [
    { title: "Hi, I’m Shashank Mishra", text: "Engineer, dreamer, and builder." },
    { title: "My Work", text: "SDE2 at Amazon — building resilient systems." },
    { title: "My Dream", text: "Top MBA programs, startup journey." },
    { title: "Beyond Work", text: "Gym, cinephile, Studio Ghibli fan." },
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % details.length), 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Canvas shadows camera={{ position: [0, 5, 15], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
        <Sky
          distance={450000}
          sunPosition={[5, 1, 8]}
          inclination={0.49}
          azimuth={0.25}
          turbidity={8}
        />
        {/* Clouds */}
        <Cloud position={[3, 4, -5]} scale={[4, 2.5, 1]} />
        <Cloud position={[-6, 5, -7]} scale={[5, 3, 1]} />
        <Cloud position={[0, 3, -6]} scale={[3.5, 2, 1]} />

        <Plane />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="bg-white/80 rounded-xl p-6 shadow-lg max-w-md text-center pointer-events-auto"
          >
            <h1 className="text-4xl font-bold mb-2">{details[step].title}</h1>
            <p className="text-lg text-gray-700">{details[step].text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

