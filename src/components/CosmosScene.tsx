"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { WORLDS } from "@/lib/worlds";

const coreVert = `varying vec3 vN; varying vec3 vP; void main(){ vN=normalMatrix*normal; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `;
const coreFrag = `uniform float uTime; uniform vec3 uA; uniform vec3 uB; varying vec3 vN; varying vec3 vP;
float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ float k=n(vP*2.5+uTime*.25)*.7+n(vP*5.+uTime*.4)*.3;
 float rim=pow(1.-abs(normalize(vN).z),2.2);
 vec3 c=mix(uA,uB,k)+rim*uB*1.2; gl_FragColor=vec4(c,1.);} `;

function Core({ a, b }: { a: string; b: string }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) } }), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((s, d) => {
    uniforms.uTime.value = s.clock.elapsedTime;
    uniforms.uA.value.lerp(new THREE.Color(a), Math.min(1, d * 3));
    uniforms.uB.value.lerp(new THREE.Color(b), Math.min(1, d * 3));
  });
  return (
    <mesh>
      <icosahedronGeometry args={[1.3, 24]} />
      <shaderMaterial ref={mat} vertexShader={coreVert} fragmentShader={coreFrag} uniforms={uniforms} />
    </mesh>
  );
}

function Portal({ i, active, onHover, onGo, reduced }: { i: number; active: boolean; onHover: (i: number | null) => void; onGo: (slug: string) => void; reduced: boolean }) {
  const w = WORLDS[i];
  const g = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const ang = (i / WORLDS.length) * Math.PI * 2;
  useFrame((s, d) => {
    const t = reduced ? 0 : s.clock.elapsedTime * 0.12;
    const a = ang + t;
    g.current.position.set(Math.cos(a) * 4.4, Math.sin(s.clock.elapsedTime * 0.6 + i) * 0.25, Math.sin(a) * 4.4);
    g.current.lookAt(0, 0, 0);
    const target = active ? 1.35 : 1;
    g.current.scale.lerp(new THREE.Vector3(target, target, target), Math.min(1, d * 6));
    if (!reduced) ring.current.rotation.z += d * (active ? 1.5 : 0.3);
  });
  return (
    <group ref={g} onPointerOver={(e) => { e.stopPropagation(); onHover(i); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = ""; }} onClick={() => onGo(w.slug)}>
      <mesh ref={ring}><torusGeometry args={[0.55, 0.06, 16, 64]} /><meshStandardMaterial color={w.colors[0]} emissive={w.colors[0]} emissiveIntensity={active ? 2.2 : 0.8} /></mesh>
      <mesh><circleGeometry args={[0.5, 48]} /><meshBasicMaterial color={w.colors[1]} transparent opacity={active ? 0.55 : 0.18} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

export default function CosmosScene({ hovered, onHover, onGo, reduced, lowPower }: { hovered: number | null; onHover: (i: number | null) => void; onGo: (slug: string) => void; reduced: boolean; lowPower: boolean }) {
  const [a, b] = hovered !== null ? WORLDS[hovered].colors : ["#2a1b5e", "#7aa7ff"];
  return (
    <Canvas dpr={lowPower ? 1 : [1, 1.75]} camera={{ position: [0, 2.2, 9], fov: 50 }} aria-hidden>
      <color attach="background" args={["#05030c"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 0]} intensity={30} color={a} />
      <Stars radius={60} depth={40} count={lowPower ? 1200 : 4000} factor={3} fade speed={reduced ? 0 : 0.6} />
      <Core a={a} b={b} />
      {WORLDS.map((_, i) => <Portal key={i} i={i} active={hovered === i} onHover={onHover} onGo={onGo} reduced={reduced} />)}
    </Canvas>
  );
}
