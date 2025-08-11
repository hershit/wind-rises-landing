import React, { useState, useEffect, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Sky } from "@react-three/drei";
import { motion, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plane as PlaneIcon } from "lucide-react";

function FloatingPlane({ speed = 0.3 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.z = Math.sin(clock.elapsedTime * speed) * 0.03;
    ref.current.position.y = 2 + Math.sin(clock.elapsedTime * speed * 0.7) * 0.2;
    ref.current.position.x = -6 + (clock.elapsedTime * 0.4) % 18;
  });
  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={[1.6, 0.4, 0.05]} />
      <meshStandardMaterial metalness={0.2} roughness={0.6} color="#f2f2f2" />
    </mesh>
  );
}

function LowPolyMountains({ layers = 3 }) {
  const arr = new Array(layers).fill(0).map((_, i) => {
    const z = -i * 2;
    const scale = 12 - i * 2;
    const color = ["#0f172a", "#1e293b", "#334155"][i % 3];
    return (
      <mesh key={i} position={[0, -1.6 - i * 0.3, z]}>
        <planeGeometry args={[scale, 3, 6, 1]} />
        <meshStandardMaterial color={color} side={2} />
      </mesh>
    );
  });
  return <group>{arr}</group>;
}

export default function WindRisesLanding() {
  const [step, setStep] = useState(0);
  const controls = useAnimation();

  const details = [
    {
      title: "Hi, I’m Shashank Mishra",
      text: "Engineer, dreamer, and builder of ideas.",
    },
    {
      title: "My Work",
      text: "SDE2 at Amazon — building resilient, large-scale systems.",
    },
    {
      title: "My Dream",
      text: "Applying to top MBA programs to launch a startup journey.",
    },
    {
      title: "Beyond Work",
      text: "Gym regular, cinephile and Studio Ghibli fan.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % details.length), 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    controls.start({ opacity: [0, 1], y: [16, 0], transition: { duration: 0.8 } });
  }, [step, controls]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-200 via-sky-100 to-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
          <Suspense fallback={null}>
            <Sky distance={450000} sunPosition={[2, 1, -1]} turbidity={6} mieCoefficient={0.005} mieDirectionalG={0.8} />
            <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade />
            <group position={[0, -2.5, 0]}>
              <LowPolyMountains layers={3} />
            </group>
            <FloatingPlane />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 py-12 flex flex-col items-center text-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="w-full">
          <div className="flex items-center justify-between w-full">
            <div className="inline-flex items-center gap-3">
              <div className="rounded-full bg-white/40 backdrop-blur p-2 shadow-lg">
                <PlaneIcon className="w-8 h-8 text-slate-800" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Shashank Mishra</h2>
                <p className="text-sm text-slate-700">Engineer • Future Founder • Ghibli Lover</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}>Contact</Button>
              <Button onClick={() => alert('Download resume flow (add link)')}>Resume</Button>
            </div>
          </div>

          <div className="mt-12">
            <motion.div animate={controls} className="mx-auto max-w-3xl">
              <Card className="p-6 rounded-3xl bg-white/70 backdrop-blur shadow-2xl">
                <CardContent>
                  <h1 className="text-4xl md:text-5xl font-extrabold mb-3">{details[step].title}</h1>
                  <p className="text-lg text-slate-700 mb-6">{details[step].text}</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <Button onClick={() => setStep((s) => (s - 1 + details.length) % details.length)}>Previous</Button>
                    <Button onClick={() => setStep((s) => (s + 1) % details.length)}>Next</Button>
                    <Button onClick={() => setStep(2)} variant="outline">My Dream</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <footer className="absolute bottom-6 w-full z-30 text-center">
        <div className="mx-auto max-w-3xl bg-white/30 backdrop-blur rounded-2xl inline-flex items-center gap-4 py-3 px-5">
          <span className="text-sm">Made with ❤️ • Inspired by The Wind Rises</span>
          <a className="underline text-sm cursor-pointer" onClick={() => window.open('https://github.com/yourusername/your-repo-name', '_blank')}>View on GitHub</a>
        </div>
      </footer>
    </div>
  );
}

