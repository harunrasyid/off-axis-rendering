import { Environment, Grid } from '@react-three/drei'

export function Diorama() {
  return (
    <group position={[0, 0, -2]}>
      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[5, 10, 6]}
        intensity={1.25}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 2, -2]} intensity={0.35} color="#93c5fd" />

      <Environment preset="city" />

      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.2, -1]}
        receiveShadow
      >
        <planeGeometry args={[24, 18]} />
        <meshStandardMaterial color="#0c1220" roughness={0.9} metalness={0.05} />
      </mesh>

      <Grid
        args={[24, 18]}
        position={[0, -1.19, -1]}
        cellSize={0.45}
        cellThickness={0.6}
        cellColor="#334155"
        sectionSize={2.25}
        sectionThickness={1.1}
        sectionColor="#475569"
        fadeDistance={22}
        fadeStrength={1}
        infiniteGrid
      />

      {/* Back wall — "window" backdrop */}
      <mesh position={[0, 0.9, -5.2]} receiveShadow>
        <planeGeometry args={[10, 5.5]} />
        <meshStandardMaterial color="#132a4a" roughness={0.65} metalness={0.1} />
      </mesh>

      {/* Side walls (shallow box) */}
      <mesh position={[-4.2, 0.6, -3]} rotation={[0, Math.PI / 2.2, 0]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial color="#1a3352" roughness={0.75} />
      </mesh>
      <mesh position={[4.2, 0.6, -3]} rotation={[0, -Math.PI / 2.2, 0]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial color="#1a3352" roughness={0.75} />
      </mesh>

      {/* Floating shapes at staggered depths */}
      <mesh position={[-1.1, 0.35, -2.2]} castShadow receiveShadow>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial
          color="#34d399"
          roughness={0.35}
          metalness={0.45}
        />
      </mesh>

      <mesh position={[1.3, -0.15, -3.4]} castShadow receiveShadow>
        <torusGeometry args={[0.5, 0.18, 16, 48]} />
        <meshStandardMaterial
          color="#f472b6"
          roughness={0.4}
          metalness={0.35}
        />
      </mesh>

      <mesh position={[0.2, 0.9, -4.2]} castShadow>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial
          color="#fbbf24"
          roughness={0.25}
          metalness={0.55}
        />
      </mesh>

      <mesh position={[-1.8, -0.4, -3.8]} rotation={[0.2, 0.6, 0.1]} castShadow>
        <boxGeometry args={[0.65, 0.65, 0.65]} />
        <meshStandardMaterial
          color="#a78bfa"
          roughness={0.45}
          metalness={0.25}
        />
      </mesh>
    </group>
  )
}
