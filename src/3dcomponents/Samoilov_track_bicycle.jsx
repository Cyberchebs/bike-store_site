// src/3dcomponents/Samoilov_track_bicycle.jsx
import React, { useMemo } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useBikeConfig } from '../context/BikeConfigContext';

export default function TrackModel(props) {
  const { nodes, materials } = useGLTF('/models/samoilov_track_bicycle.glb');
  const { frameColor, rimColor, frameTexture } = useBikeConfig();

  const carbonMap = useTexture('/public/textures/Carbon_Fiber_001_basecolor.jpg');

  useMemo(() => {
    carbonMap.wrapS = carbonMap.wrapT = THREE.RepeatWrapping;
    carbonMap.repeat.set(3, 3);
  }, [carbonMap]);

  // Frame: materials.material is used ONLY by frame tubes in this asset, safe to swap wholesale
  const frameMaterial = useMemo(() => {
    const mat = materials.material.clone();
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
  }, [materials.material, frameColor, frameTexture, carbonMap]);

  // Rim: material_2 is a shared atlas (tyres, saddle, chain, hubs, rim) —
  // so instead of swapping the whole material, we only apply rimMaterial
  // to the actual wheel/rim meshes below, leaving tyres/saddle/chain untouched.
  const rimMaterial = useMemo(() => {
    const mat = materials.material_2.clone();
    mat.color = new THREE.Color(rimColor);
    mat.metalness = 0.85;
    mat.roughness = 0.3;
    mat.map = null;
    mat.needsUpdate = true;
    return mat;
  }, [materials.material_2, rimColor]);

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <mesh geometry={nodes.bridge_lp_UV1_0.geometry} material={frameMaterial} position={[-27.555, 10.34, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.chainstay_lp_UV1_0.geometry} material={frameMaterial} position={[-10.4, -21.905, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.downbridge_lp_UV1_0.geometry} material={frameMaterial} position={[-11.057, -22.018, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[100, 60.549, 100]} />
        <mesh geometry={nodes.downtube_lp_UV1_0.geometry} material={frameMaterial} position={[11.754, -2.839, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.dropout_front_lp_UV1_0.geometry} material={frameMaterial} position={[45, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.dropout_r_lp_UV1_0.geometry} material={frameMaterial} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.fork_leg_lp_UV1_0.geometry} material={frameMaterial} position={[33.719, 9.893, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.frame_bb_lp_UV1_0.geometry} material={frameMaterial} position={[-8, -22, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.headtube_lp_UV1_0.geometry} material={frameMaterial} position={[30.887, 19.384, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.seatpostclamp_lp_UV1_0.geometry} material={frameMaterial} position={[-14.836, 1.441, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.seattube_lp_UV1_0.geometry} material={frameMaterial} position={[-14.836, 1.441, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.stereer_lp_UV1_0.geometry} material={frameMaterial} position={[30.628, 20.481, 0]} rotation={[-Math.PI / 2, 1.305, 0]} scale={100} />
        <mesh geometry={nodes.toptube_lp_UV1_0.geometry} material={frameMaterial} position={[3.992, 22.534, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.seatstay_lp_UV1_0.geometry} material={frameMaterial} position={[-32.14, 2.748, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />

        {/* Components — headset, crank, stem, seatpost etc. Left as original material_1 (not part of frame/rim customization). */}
        <mesh geometry={nodes.axle_lp_UV2_0.geometry} material={materials.material_1} position={[45, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.chainring_lp_UV2_0.geometry} material={materials.material_1} position={[-8, -22, 4.465]} rotation={[-Math.PI / 2, 0, 0]} scale={[100, 70.731, 100]} />
        <mesh geometry={nodes.cog_lp_UV2_0.geometry} material={materials.material_1} position={[-44.466, -19, 4.457]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.dust_cap_lp_UV2_0.geometry} material={materials.material_1} position={[-8, -22, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.handlebar_lp_UV2_0.geometry} material={materials.material_1} position={[36.205, 29.135, 0]} scale={100} />
        <mesh geometry={nodes.headset1_lp_UV2_0.geometry} material={materials.material_1} position={[28.918, 26.778, 0]} rotation={[-Math.PI / 2, -0.262, 0.672]} scale={100} />
        <mesh geometry={nodes.headset2_lp_UV2_0.geometry} material={materials.material_1} position={[29.188, 25.771, 0]} rotation={[-Math.PI / 2, -0.262, 0.427]} scale={100} />
        <mesh geometry={nodes.headset3_lp_UV2_0.geometry} material={materials.material_1} position={[29.505, 24.587, 0]} rotation={[-Math.PI / 2, -0.262, 0]} scale={100} />
        <mesh geometry={nodes.headset4_lp_UV2_0.geometry} material={materials.material_1} position={[32.292, 14.308, 0]} rotation={[-Math.PI / 2, -0.262, 0]} scale={100} />
        <mesh geometry={nodes.headset5_lp_UV2_0.geometry} material={materials.material_1} position={[32.838, 12.27, 0]} rotation={[-Math.PI / 2, -0.271, 0]} scale={100} />
        <mesh geometry={nodes.l_crank_arm_lp_UV2_0.geometry} material={materials.material_1} position={[-8, -22, 0]} rotation={[0, 0, Math.PI]} scale={100} />
        <mesh geometry={nodes.lock_lp_UV2_0.geometry} material={materials.material_1} position={[-44.466, -19, 4.798]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.r_crank_arm_lp_UV2_0.geometry} material={materials.material_1} position={[-8, -22, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.seatpost_binder_lp_UV2_0.geometry} material={materials.material_1} position={[-23.57, 23.67, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.seatpost_clamp_lp_UV2_0.geometry} material={materials.material_1} position={[-26.695, 34.888, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.seatpost_lp_UV2_0.geometry} material={materials.material_1} position={[-19.955, 18.662, 0]} rotation={[-Math.PI / 2, -0.287, 0]} scale={100} />
        <mesh geometry={nodes.stem_lp_UV2_0.geometry} material={materials.material_1} position={[29.569, 24.075, 0]} rotation={[-Math.PI / 2, -0.262, 0]} scale={100} />
        <mesh geometry={nodes.wheelnut3_lp_UV2_0.geometry} material={materials.material_1} position={[45, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />

        {/* Wheel/rim meshes — get rimMaterial */}
        <mesh geometry={nodes.rim_front_lp_UV3_0.geometry} material={rimMaterial} position={[45, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.front_hub_lp_UV3_0.geometry} material={rimMaterial} position={[45, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.rear_hub_lp_UV3_0.geometry} material={rimMaterial} position={[-44.466, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.spoke_base_lp_UV3_0.geometry} material={rimMaterial} position={[45, -19, 0]} rotation={[-Math.PI / 2, Math.PI / 5, 0]} scale={100} />
        <mesh geometry={nodes.wheel_nipple_lp_UV3_0.geometry} material={rimMaterial} position={[50, 11.505, 0]} rotation={[-Math.PI / 2, 0.16, 0]} scale={100} />

        {/* Rubber/saddle/misc — left as original material_2, NOT recolored */}
        <mesh geometry={nodes.bolt_lp_UV3_0.geometry} material={materials.material_2} position={[37.421, 27.377, 0]} rotation={[-Math.PI / 2, Math.PI / 6, 0]} scale={100} />
        <mesh geometry={nodes.bracket_axle_lp_UV3_0.geometry} material={materials.material_2} position={[-8, -22, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.bracket_lp_UV3_0.geometry} material={materials.material_2} position={[-8, -22, 0]} scale={100} />
        <mesh geometry={nodes.chain_lp_UV3_0.geometry} material={materials.material_2} position={[-7.835, -22, 4.465]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.chainringbolts_lp_UV3_0.geometry} material={materials.material_2} position={[-8, -22, 4.602]} rotation={[-Math.PI / 2, -1.257, 0]} scale={100} />
        <mesh geometry={nodes.disc_rear_lp_UV3_0.geometry} material={materials.material_2} position={[-44.466, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.saddle_lp_UV3_0.geometry} material={materials.material_2} position={[-35.809, 37.585, -0.163]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.saddle_rails_lp_UV3_0.geometry} material={materials.material_2} position={[0, 34.894, 0]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={100} />
        <mesh geometry={nodes.tyre_lp_UV3_0.geometry} material={materials.material_2} position={[45, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.tyre2_lp_UV3_0.geometry} material={materials.material_2} position={[-44.466, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.axle2_lp_UV2_0.geometry} material={materials.material_1} position={[-44.466, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.wheelnut2_UV2_0.geometry} material={materials.material_1} position={[-44.466, -19, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
      </group>
    </group>
  )
}

useGLTF.preload('/models/samoilov_track_bicycle.glb')