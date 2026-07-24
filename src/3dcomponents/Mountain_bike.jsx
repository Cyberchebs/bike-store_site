// src/3dcomponents/Mountain_bike.jsx
import React, { useMemo } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useBikeConfig } from '../context/BikeConfigContext';

export default function MountainModel(props) {
  const { nodes, materials } = useGLTF('/models/mountain_bike.glb');
  const { frameColor, frameTexture } = useBikeConfig();
  // NOTE: rimColor intentionally unused here — see comment below.

  const carbonMap = useTexture('/public/textures/Carbon_Fiber_001_basecolor.jpg');

  useMemo(() => {
    carbonMap.wrapS = carbonMap.wrapT = THREE.RepeatWrapping;
    carbonMap.repeat.set(3, 3);
  }, [carbonMap]);

  // Frame: MetalColor + MetalWhite share the same transform as one frame mesh —
  // treating both as frame paint zones (two-tone frame).
  const makeFrameMat = (base) => {
    const mat = base.clone();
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
  };

  const frameColorMat = useMemo(
    () => makeFrameMat(materials.MetalColor),
    [materials.MetalColor, frameColor, frameTexture, carbonMap]
  );
  const frameWhiteMat = useMemo(
    () => makeFrameMat(materials.MetalWhite),
    [materials.MetalWhite, frameColor, frameTexture, carbonMap]
  );

  // Rim: NOT customizable on this asset. MetalBlack belongs to the chain assembly
  // (different transform entirely) and Rubber is the tyre — neither is a rim.
  // If you want rim color on this bike, you'll need to open mountain_bike.glb in
  // a viewer (e.g. https://gltf-viewer.donmccurdy.com/) and check whether a rim
  // mesh/material exists under a name that didn't survive gltfjsx's auto-naming.

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <group position={[0, 216.054, -80.408]} rotation={[-Math.PI / 2, 0, 0]} scale={158.79}>
          <mesh geometry={nodes.Chain_MetalBlack_0.geometry} material={materials.MetalBlack} />
          <mesh geometry={nodes.Chain_MetalBlack_0_1.geometry} material={materials.MetalBlack} />
          <mesh geometry={nodes.Chain_MetalBlack_0_2.geometry} material={materials.MetalBlack} />
        </group>
        <group position={[0, 81.241, -48.258]} rotation={[-Math.PI / 2, 0, 0]} scale={100}>
          <mesh geometry={nodes.Rubber_Rubber_0.geometry} material={materials.Rubber} />
          <mesh geometry={nodes.Rubber_Rubber_0_1.geometry} material={materials.Rubber} />
        </group>
        <mesh geometry={nodes.MetalBlack_MetalBlack_0.geometry} material={materials.MetalBlack} position={[0, 216.054, -80.408]} rotation={[-Math.PI / 2, 0, 0]} scale={158.79} />
        <mesh geometry={nodes.MetalColor_MetalColor_0.geometry} material={frameColorMat} position={[0, 92.932, 133.608]} rotation={[-1.999, 0, 0]} scale={[100, 100, 107.091]} />
        <mesh geometry={nodes.MetalWhite_MetalWhite_0.geometry} material={frameWhiteMat} position={[0, 92.932, 133.608]} rotation={[-1.999, 0, 0]} scale={[100, 100, 107.091]} />
      </group>
    </group>
  )
}

useGLTF.preload('/models/mountain_bike.glb')