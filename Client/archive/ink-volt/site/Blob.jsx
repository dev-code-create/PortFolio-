import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";

// Liquid-chrome blob that drifts toward the pointer.
function Shape() {
  const ref = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  const wide = viewport.width > 6;

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, dt) => {
    const m = ref.current;
    if (!m) return;
    m.rotation.x += dt * 0.12;
    m.rotation.y += dt * 0.18;
    const tx = (wide ? 1.6 : 0) + mouse.current.x * 0.5;
    const ty = (wide ? 0.2 : 0.6) + mouse.current.y * 0.35;
    m.position.x += (tx - m.position.x) * 0.04;
    m.position.y += (ty - m.position.y) * 0.04;
  });

  return (
    <Float speed={1.3} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} scale={wide ? 1.55 : 1.15}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial distort={0.4} speed={1.6} metalness={1} roughness={0.06} color="#e6e6e6" />
      </mesh>
    </Float>
  );
}

export default function Blob({ accent = "#c6ff3d" }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <Shape />
      {/* procedural studio lighting: no HDR download */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" color={accent} intensity={8} position={[-2, 2, 3]} scale={3} />
          <Lightformer form="rect" intensity={3} position={[6, -1, -1]} scale={[10, 1, 1]} />
          <Lightformer form="rect" color={accent} intensity={2} position={[-6, -3, 2]} scale={[8, 0.6, 1]} />
        </group>
      </Environment>
    </Canvas>
  );
}
