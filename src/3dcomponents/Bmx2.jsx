// src/3dcomponents/Bmx2.jsx
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useBikeConfig } from '../context/bikeConfigContext';
import { useMemo } from 'react';

export default function BmxModel(props) {
  const { nodes, materials } = useGLTF('/public/models/bmx2.glb');
  const { frameColor, rimColor, frameTexture } = useBikeConfig();

  // Only load the carbon texture when actually needed
    const carbonMap = useTexture('/public/textures/Carbon_Fiber_001_basecolor.jpg');

  useMemo(() => {
    if (carbonMap) {
      carbonMap.wrapS = carbonMap.wrapT = THREE.RepeatWrapping;
      carbonMap.repeat.set(4, 4);
    }
  }, [carbonMap]);

  // Clone materials so we don't mutate the shared cached GLTF materials
  const frameMaterial = useMemo(() => {
    const mat = materials.frame.clone();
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
  }, [materials.frame, frameColor, frameTexture, carbonMap]);

  const rimMaterial = useMemo(() => {
    const mat = materials.light_metal.clone();
    mat.color = new THREE.Color(rimColor);
    mat.metalness = 0.85;
    mat.roughness = 0.3;
    mat.needsUpdate = true;
    return mat;
  }, [materials.light_metal, rimColor]);

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <group position={[0, 36.336, -16.852]} rotation={[-1.904, 0, 0]} scale={1.41}>
          <mesh geometry={nodes.frame_axis_frame_0.geometry} material={frameMaterial} />
          <mesh geometry={nodes.frame_axis_light_metal_0.geometry} material={materials.light_metal} />
        </group>
        <group position={[0, 34.534, -15.896]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[2.884, 2.884, 4.648]}>
          <mesh geometry={nodes.frame_pedals_dark_metal_0.geometry} material={materials.dark_metal} />
          <mesh geometry={nodes.frame_pedals_frame_0.geometry} material={frameMaterial} />
        </group>
        <group position={[0, 3.685, -23.796]} rotation={[-1.497, 0, 0]} scale={2.385}>
          <mesh geometry={nodes.seat_pedals_0.geometry} material={materials.pedals} />
          <mesh geometry={nodes.seat_seat_0.geometry} material={materials.seat} />
          <mesh geometry={nodes.seat_seta_stitches_0.geometry} material={materials.seta_stitches} />
        </group>
        <group position={[6.458, 34.534, -15.896]} rotation={[-Math.PI / 2, 0, 0]} scale={100}>
          <mesh geometry={nodes.pedals_r_light_metal_0.geometry} material={materials.light_metal} />
          <mesh geometry={nodes.pedals_r_dark_metal_0.geometry} material={materials.dark_metal} />
        </group>
        <group position={[-6.458, 34.534, -15.896]} rotation={[Math.PI / 2, 0, 0]} scale={100}>
          <mesh geometry={nodes.pedals_r001_light_metal_0.geometry} material={materials.light_metal} />
          <mesh geometry={nodes.pedals_r001_dark_metal_0.geometry} material={materials.dark_metal} />
        </group>
        <group position={[0, 59.594, -27.307]} rotation={[0, Math.PI / 2, 0]} scale={0.727}>
          <mesh geometry={nodes.seat_srews_frame_0.geometry} material={frameMaterial} />
          <mesh geometry={nodes.seat_srews_dark_metal_0.geometry} material={materials.dark_metal} />
        </group>
        <mesh geometry={nodes.chain_piece_dark_metal_0.geometry} material={materials.dark_metal} position={[-4.495, 27.967, -34.745]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={0.238} />
        <mesh geometry={nodes.seat_holder_bot_dark_metal_0.geometry} material={materials.dark_metal} position={[0, 65.232, -26.747]} rotation={[-1.92, 0, 0]} scale={1.421} />
        <mesh geometry={nodes.seat_holder_top_chain_0.geometry} material={materials.chain} position={[0, 65.232, -26.747]} rotation={[-1.822, Math.PI / 2, 0]} scale={1.421} />
        <mesh geometry={nodes.frame_top_frame_0.geometry} material={frameMaterial} position={[0, 71.582, 33.156]} rotation={[2.889, 0, 0]} scale={1.779} />
        <mesh geometry={nodes.frame_bot_frame_0.geometry} material={frameMaterial} position={[0, 59.602, 23.413]} rotation={[2.565, 0, 0]} scale={1.84} />
        <mesh geometry={nodes.frame_back_frame_0.geometry} material={frameMaterial} position={[0, 33.183, -17.017]} rotation={[3.035, 0.282, 0.03]} scale={1.779} />
        <mesh geometry={nodes.front_wheel_circle_light_metal_0.geometry} material={rimMaterial} position={[0, 29.459, 52.358]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={23.709} />
        <mesh geometry={nodes.back_wheel_circle_light_metal_0.geometry} material={rimMaterial} position={[0, 29.459, -56.24]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={23.709} />
        <mesh geometry={nodes.frame_bot_small_holder_frame_0.geometry} material={frameMaterial} position={[0, 32.268, -27.213]} rotation={[-1.676, 0, 0]} scale={3.763} />
        <mesh geometry={nodes.frame_top_small_holder_frame_0.geometry} material={frameMaterial} position={[0, 48.878, -33.687]} rotation={[-2.275, 0, 0]} scale={[4.326, 3.763, 3.763]} />
        <mesh geometry={nodes.fork_dark_metal_0.geometry} material={materials.dark_metal} position={[3.619, 58.421, 40.033]} rotation={[-1.857, 0, 0]} scale={1.833} />
        <mesh geometry={nodes.bc_wheel_holder_dark_metal_0.geometry} material={materials.dark_metal} rotation={[-Math.PI / 2, 0, 0]} scale={[112.962, 100, 100]} />
        <mesh geometry={nodes.fr_wheel_holder_dark_metal_0.geometry} material={materials.dark_metal} rotation={[-Math.PI / 2, 0, 0]} scale={[112.962, 100, 100]} />
        <mesh geometry={nodes.stem_dark_metal_0.geometry} material={materials.dark_metal} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <mesh geometry={nodes.handlebar_holder_frame_0.geometry} material={frameMaterial} position={[3.619, 58.421, 40.033]} rotation={[-1.857, 0, 0]} scale={1.833} />
        <mesh geometry={nodes.handlebars_dark_metal_0.geometry} material={materials.dark_metal} position={[0, 81.807, 39.658]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={1.32} />
        <mesh geometry={nodes.handles_pedals_0.geometry} material={materials.pedals} position={[30.7, 106.196, 30.912]} rotation={[0, 1.527, -Math.PI / 2]} scale={1.32} />
        <mesh geometry={nodes.handlebars001_dark_metal_0.geometry} material={materials.dark_metal} position={[0, 93.882, 34.114]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[0.929, 0.929, 1.295]} />
        <mesh geometry={nodes.pedals_pedals_0.geometry} material={materials.pedals} position={[16.046, 16.529, -15.957]} rotation={[Math.PI / 2, 0, 0]} scale={[0.632, 0.681, 0.693]} />
        <mesh geometry={nodes.pedals001_pedals_0.geometry} material={materials.pedals} position={[-16.063, 52.541, -15.972]} rotation={[Math.PI / 2, 0, 0]} scale={[0.632, 0.681, 0.693]} />
        <mesh geometry={nodes.front_wheel_wheels_outter_0.geometry} material={materials.wheels_outter} position={[0, 29.459, 52.358]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[23.709, 23.709, 26.401]} />
        <mesh geometry={nodes.sprocket_cover_dark_metal_0.geometry} material={materials.dark_metal} position={[-5.265, 34.534, -15.896]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[7.062, 7.062, 0.321]} />
        <mesh geometry={nodes.sprocket_light_metal_0.geometry} material={rimMaterial} position={[-4.455, 34.534, -15.896]} rotation={[-1.423, Math.PI / 2, 0]} scale={1.378} />
        <mesh geometry={nodes.Cylinder_light_metal_0.geometry} material={rimMaterial} position={[-4.471, 29.294, -56.322]} rotation={[-1.708, Math.PI / 2, 0]} scale={[2.575, 2.575, 0.094]} />
        <mesh geometry={nodes.wheels_spirals_bck_light_metal_0.geometry} material={rimMaterial} position={[0, 29.459, -56.24]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={22.24} />
        <mesh geometry={nodes.wheels_spirals_fr_light_metal_0.geometry} material={rimMaterial} position={[0, 29.459, 52.358]} rotation={[0.63, -Math.PI / 2, 0]} scale={22.24} />
        <mesh geometry={nodes.back_wheel_wheels_outter_0.geometry} material={materials.wheels_outter} position={[0, 29.459, -56.24]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[23.709, 23.709, 26.401]} />
      </group>
    </group>
  )
}

useGLTF.preload('/public/models/bmx2.glb')