// src/3dcomponents/Bicycleroadster.jsx
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useBikeConfig } from '../context/bikeConfigContext';
import { useMemo } from 'react';

export default function RoadsterModel(props) {
  const { nodes, materials } = useGLTF('/models/bicycleroadster.glb');
  const { frameColor, rimColor, frameTexture } = useBikeConfig();
  

  const carbonMap = useTexture('/public/textures/Carbon_Fiber_001_basecolor.jpg');

  useMemo(() => {
    carbonMap.wrapS = carbonMap.wrapT = THREE.RepeatWrapping;
    carbonMap.repeat.set(2, 2);
  }, [carbonMap]);

  // Frame: body_forward_painted (front fork/body) + body_main_painted (main frame) —
  // these are the two "painted" surfaces in this asset, everything else (_bright,
  // _connection) is chrome trim and stays untouched.
  const frameMaterial = useMemo(() => {
    const mat = materials.bicycle_body_main_painted.clone();
    mat.color = new THREE.Color(frameColor);
    if (frameTexture === 'carbon') {
      mat.map = carbonMap;
      mat.metalness = 0.2;
      mat.roughness = 0.6;
    } else {
      mat.map = null;
      mat.metalness = 0.9;
      mat.roughness = 0.25;
    }
    mat.needsUpdate = true;
    return mat;
  }, [materials.bicycle_body_main_painted, frameColor, frameTexture, carbonMap]);

  // Rim: the "_interior" materials are the wheel rim/spoke surfaces (as opposed
  // to "_rubber" which is the tyre). We also tie the hub origin + spoke "needles"
  // meshes to the same rim color so the whole wheel assembly reads as one finish.
  const rimMaterial = useMemo(() => {
    const mat = materials.bicycle_wheel_forward_interior.clone();
    mat.color = new THREE.Color(rimColor);
    mat.metalness = 0.85;
    mat.roughness = 0.3;
    mat.map = null;
    mat.needsUpdate = true;
    return mat;
  }, [materials.bicycle_wheel_forward_interior, rimColor]);

  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.364}>
        <group position={[2, 0, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={nodes.bicycle_wheel_forward_0.geometry} material={materials.bicycle_wheel_forward_rubber} />
          <mesh geometry={nodes.bicycle_wheel_forward_1.geometry} material={rimMaterial} />
        </group>
        <group position={[-1.6, 0, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={nodes.bicycle_wheel_back_0.geometry} material={materials.bicycle_wheel_back_rubber} />
          <mesh geometry={nodes.bicycle_wheel_back_1.geometry} material={rimMaterial} />
        </group>
        <group position={[0.007, 0, 0.822]} rotation={[-Math.PI, 0, 0]}>
          <mesh geometry={nodes.bicycle_pedals_0.geometry} material={materials.bicycle_pedals_pedals} />
          <mesh geometry={nodes.bicycle_pedals_1.geometry} material={materials.bicycle_pedals_bright} />
        </group>
        <group position={[2, 0, 1.05]} rotation={[0, -0.436, 0]}>
          <mesh geometry={nodes.bicycle_body_forward_0.geometry} material={frameMaterial} />
          <mesh geometry={nodes.bicycle_body_forward_1.geometry} material={materials.bicycle_body_forward_bright} />
          <mesh geometry={nodes.bicycle_body_forward_2.geometry} material={materials.bicycle_body_forward_connection} />
        </group>
        <group position={[1.083, 0, 3.017]} rotation={[0, -0.611, 0]}>
          <mesh geometry={nodes.bicycle_helm_0.geometry} material={materials.bicycle_helm_handle} />
          <mesh geometry={nodes.bicycle_helm_1.geometry} material={materials.bicycle_helm_bright} />
        </group>
        <group position={[-1.6, 0, 1.05]} rotation={[0, 0.873, 0]}>
          <mesh geometry={nodes.bicycle_body_main_0.geometry} material={frameMaterial} />
          <mesh geometry={nodes.bicycle_body_main_1.geometry} material={materials.bicycle_body_main_bright} />
        </group>
        <mesh geometry={nodes.bicycle_seat_0.geometry} material={materials.bicycle_seat} position={[-0.58, 0, 2.638]} />
        <mesh geometry={nodes.bicycle_wheel_origin_forward_0.geometry} material={rimMaterial} position={[2, 0, 1.05]} />
        <mesh geometry={nodes.bicycle_wheel_origin_back_0.geometry} material={rimMaterial} position={[-1.6, 0, 1.05]} />
        <mesh geometry={nodes.bicycle_needles_forward_0.geometry} material={rimMaterial} position={[2, 0, 1.05]} />
        <mesh geometry={nodes.bicycle_needles_back_0.geometry} material={rimMaterial} position={[-1.6, 0, 1.05]} />
        <mesh geometry={nodes.bicycle_gear_main_0.geometry} material={materials.bicycle_gear_main} position={[0.007, -0.12, 0.822]} />
        <mesh geometry={nodes.bicycle_gear_back_0.geometry} material={materials.bicycle_gear_back} position={[-1.6, -0.12, 1.05]} />
        <mesh geometry={nodes.bicycle_chain_0.geometry} material={materials.bicycle_chain} position={[-1.6, 0, 1.05]} />
        <mesh geometry={nodes.bicycle_cover_back_0.geometry} material={materials.bicycle_cover_back} position={[-0.7, 0, 1.85]} />
        <mesh geometry={nodes.bicycle_cover_forward_0.geometry} material={materials.bicycle_cover_forward} position={[1.814, 0, 2.386]} rotation={[0, -0.998, 0]} />
      </group>
    </group>
  )
}

useGLTF.preload('/models/bicycleroadster.glb')