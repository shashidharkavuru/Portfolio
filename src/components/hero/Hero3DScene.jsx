import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";

/* =====================================================================
   Hero3DScene: the only real WebGL scene on the site.
   Lazy-loaded by Hero.jsx (React.lazy), so three.js is downloaded only
   after the text content is already on screen.

   Performance choices
   - Few objects, low-poly geometry (sphere 48 segments, torus 24×64…).
   - Lighting: one ambient + one directional light. Reflections come from
     an Environment built from Lightformers and rendered ONCE (frames={1}),
     so there is no HDR file to download and no per-frame env cost.
   - ContactShadows at low resolution for a soft ground shadow.
   - DPR capped (1.5 on phones, 2 on desktop).
   - `paused` stops the render loop when the hero is off screen.
   - `lite` (phones/tablets) removes the small orbiting elements.
   ===================================================================== */

const COLORS = {
  blue: "#4169F5",
  lavender: "#A58BFA",
  coral: "#FF806B",
  yellow: "#FFD66B",
  sky: "#DCEAFF",
  navy: "#18243D"
};

/** Glossy, clear-coated "premium plastic" material */
function Glossy({ color, roughness = 0.18 }) {
  return <meshPhysicalMaterial color={color} roughness={roughness} metalness={0.05} clearcoat={1} clearcoatRoughness={0.12} />;
}

/** Rotates the whole composition slightly toward the pointer (parallax). */
function PointerRig({ pointer, children }) {
  const group = useRef();
  useFrame((_, delta) => {
    const g = group.current;
    // Exponential smoothing: move a fraction of the way each frame
    const k = 1 - Math.pow(0.002, delta);
    g.rotation.y += (pointer.current.x * 0.35 - g.rotation.y) * k;
    g.rotation.x += (-pointer.current.y * 0.2 - g.rotation.x) * k;
    g.position.x += (pointer.current.x * 0.25 - g.position.x) * k;
  });
  return <group ref={group}>{children}</group>;
}

/** Small "technology" pieces orbiting the blue sphere */
function Orbiters() {
  const ref = useRef();
  const items = useMemo(
    () => [
      { r: 1.75, a: 0, y: 0.2, color: COLORS.sky, shape: "cube" },
      { r: 1.75, a: (Math.PI * 2) / 3, y: -0.25, color: COLORS.lavender, shape: "octa" },
      { r: 1.75, a: (Math.PI * 4) / 3, y: 0.1, color: COLORS.yellow, shape: "cube" }
    ],
    []
  );
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.35;
  });
  return (
    <group ref={ref}>
      {items.map((it, i) => (
        <mesh key={i} position={[Math.cos(it.a) * it.r, it.y, Math.sin(it.a) * it.r]} rotation={[0.6, 0.6, 0]} castShadow>
          {it.shape === "cube" ? <boxGeometry args={[0.22, 0.22, 0.22]} /> : <octahedronGeometry args={[0.17, 0]} />}
          <Glossy color={it.color} />
        </mesh>
      ))}
    </group>
  );
}

/** Thin orbital ring that slowly precesses around the sphere */
function OrbitRing() {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.25 + 0.35;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.3, 0, 0.35]}>
      <torusGeometry args={[1.75, 0.012, 8, 96]} />
      <meshBasicMaterial color={COLORS.navy} transparent opacity={0.25} />
    </mesh>
  );
}

function Composition({ lite }) {
  return (
    <>
      {/* Blue hero sphere + orbit */}
      <group position={[1.25, 0.8, -0.8]}>
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
          <mesh castShadow>
            <sphereGeometry args={[0.95, 48, 48]} />
            <Glossy color={COLORS.blue} roughness={0.12} />
          </mesh>
          <OrbitRing />
          {!lite && <Orbiters />}
        </Float>
      </group>

      {/* Lavender torus */}
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh position={[-1.6, -0.9, 0.3]} rotation={[0.9, 0.4, 0.2]} castShadow>
          <torusGeometry args={[0.48, 0.19, 24, 64]} />
          <Glossy color={COLORS.lavender} />
        </mesh>
      </Float>

      {/* Coral rounded cube */}
      <Float speed={1.4} rotationIntensity={0.9} floatIntensity={0.7}>
        <RoundedBox args={[0.7, 0.7, 0.7]} radius={0.14} smoothness={4} position={[1.55, -1.35, 0.5]} rotation={[0.5, 0.7, 0.1]} castShadow>
          <Glossy color={COLORS.coral} />
        </RoundedBox>
      </Float>

      {/* Small yellow accent (used sparingly) */}
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1}>
        <mesh position={[-1.6, 1.55, -0.2]} castShadow>
          <icosahedronGeometry args={[0.28, 0]} />
          <Glossy color={COLORS.yellow} roughness={0.25} />
        </mesh>
      </Float>

      {/* Navy capsule for contrast */}
      {!lite && (
        <Float speed={1.3} rotationIntensity={0.6} floatIntensity={0.9}>
          <mesh position={[-0.2, -1.75, 0.8]} rotation={[0, 0, 1.1]} castShadow>
            <capsuleGeometry args={[0.16, 0.6, 8, 16]} />
            <Glossy color={COLORS.navy} roughness={0.3} />
          </mesh>
        </Float>
      )}
    </>
  );
}

export default function Hero3DScene({ pointer, paused = false, lite = false }) {
  return (
    <Canvas
      className="hero3d-canvas"
      camera={{ position: [0, 0, 8.6], fov: 38 }}
      dpr={lite ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={paused ? "never" : "always"}
      aria-hidden="true"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#ffffff" />

      <PointerRig pointer={pointer}>
        <Composition lite={lite} />
      </PointerRig>

      <ContactShadows position={[0, -2.45, 0]} opacity={0.32} scale={9} blur={2.6} far={4} resolution={lite ? 256 : 512} color={COLORS.navy} frames={lite ? 1 : Infinity} />

      {/* Studio reflections from simple light panels, baked once */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 2]} scale={[8, 2, 1]} rotation-x={Math.PI / 2} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[-5, 1, 1]} scale={[3, 5, 1]} rotation-y={Math.PI / 2} color={COLORS.sky} />
        <Lightformer form="rect" intensity={1} position={[5, 0, 1]} scale={[3, 5, 1]} rotation-y={-Math.PI / 2} color="#FFE7E2" />
        <Lightformer form="circle" intensity={1.5} position={[0, 0, -6]} scale={4} color="#F7F5EF" />
      </Environment>
    </Canvas>
  );
}

