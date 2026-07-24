// src/3dcomponents/BmxWireframe.jsx
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

// Small helper so we don't repeat <lineSegments><edgesGeometry/><lineBasicMaterial/></lineSegments> everywhere
function Edge({ geometry, color, ...props }) {
  return (
    <lineSegments {...props}>
      <edgesGeometry args={[geometry]} />
      <lineBasicMaterial color={color} />
    </lineSegments>
  );
}

export default function BmxWireframe(props) {
  const { nodes } = useGLTF('/public/models/bmx2.glb');
  const  frameColor  = 'red';
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5 // Adjust 0.5 for speed
    }
  })

  return (
    <group {...props} dispose={null} ref={groupRef}>
      <group scale={0.01} position={[0.1, -0.6, -0.7]}>
        <group position={[0, 36.336, -16.852]} rotation={[-1.904, 0, 0]} scale={1.41}>
          <Edge geometry={nodes.frame_axis_frame_0.geometry} color={frameColor} />
          <Edge geometry={nodes.frame_axis_light_metal_0.geometry} color={frameColor} />
        </group>
        <group position={[0, 34.534, -15.896]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[2.884, 2.884, 4.648]}>
          <Edge geometry={nodes.frame_pedals_dark_metal_0.geometry} color={frameColor} />
          <Edge geometry={nodes.frame_pedals_frame_0.geometry} color={frameColor} />
        </group>
        <group position={[0, 3.685, -23.796]} rotation={[-1.497, 0, 0]} scale={2.385}>
          <Edge geometry={nodes.seat_pedals_0.geometry} color={frameColor} />
          <Edge geometry={nodes.seat_seat_0.geometry} color={frameColor} />
          <Edge geometry={nodes.seat_seta_stitches_0.geometry} color={frameColor} />
        </group>
        <group position={[6.458, 34.534, -15.896]} rotation={[-Math.PI / 2, 0, 0]} scale={100}>
          <Edge geometry={nodes.pedals_r_light_metal_0.geometry} color={frameColor} />
          <Edge geometry={nodes.pedals_r_dark_metal_0.geometry} color={frameColor} />
        </group>
        <group position={[-6.458, 34.534, -15.896]} rotation={[Math.PI / 2, 0, 0]} scale={100}>
          <Edge geometry={nodes.pedals_r001_light_metal_0.geometry} color={frameColor} />
          <Edge geometry={nodes.pedals_r001_dark_metal_0.geometry} color={frameColor} />
        </group>
        <group position={[0, 59.594, -27.307]} rotation={[0, Math.PI / 2, 0]} scale={0.727}>
          <Edge geometry={nodes.seat_srews_frame_0.geometry} color={frameColor} />
          <Edge geometry={nodes.seat_srews_dark_metal_0.geometry} color={frameColor} />
        </group>
        <Edge geometry={nodes.chain_piece_dark_metal_0.geometry} color={frameColor} position={[-4.495, 27.967, -34.745]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={0.238} />
        <Edge geometry={nodes.seat_holder_bot_dark_metal_0.geometry} color={frameColor} position={[0, 65.232, -26.747]} rotation={[-1.92, 0, 0]} scale={1.421} />
        <Edge geometry={nodes.seat_holder_top_chain_0.geometry} color={frameColor} position={[0, 65.232, -26.747]} rotation={[-1.822, Math.PI / 2, 0]} scale={1.421} />
        <Edge geometry={nodes.frame_top_frame_0.geometry} color={frameColor} position={[0, 71.582, 33.156]} rotation={[2.889, 0, 0]} scale={1.779} />
        <Edge geometry={nodes.frame_bot_frame_0.geometry} color={frameColor} position={[0, 59.602, 23.413]} rotation={[2.565, 0, 0]} scale={1.84} />
        <Edge geometry={nodes.frame_back_frame_0.geometry} color={frameColor} position={[0, 33.183, -17.017]} rotation={[3.035, 0.282, 0.03]} scale={1.779} />
        <Edge geometry={nodes.front_wheel_circle_light_metal_0.geometry} color={frameColor} position={[0, 29.459, 52.358]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={23.709} />
        <Edge geometry={nodes.back_wheel_circle_light_metal_0.geometry} color={frameColor} position={[0, 29.459, -56.24]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={23.709} />
        <Edge geometry={nodes.frame_bot_small_holder_frame_0.geometry} color={frameColor} position={[0, 32.268, -27.213]} rotation={[-1.676, 0, 0]} scale={3.763} />
        <Edge geometry={nodes.frame_top_small_holder_frame_0.geometry} color={frameColor} position={[0, 48.878, -33.687]} rotation={[-2.275, 0, 0]} scale={[4.326, 3.763, 3.763]} />
        <Edge geometry={nodes.fork_dark_metal_0.geometry} color={frameColor} position={[3.619, 58.421, 40.033]} rotation={[-1.857, 0, 0]} scale={1.833} />
        <Edge geometry={nodes.bc_wheel_holder_dark_metal_0.geometry} color={frameColor} rotation={[-Math.PI / 2, 0, 0]} scale={[112.962, 100, 100]} />
        <Edge geometry={nodes.fr_wheel_holder_dark_metal_0.geometry} color={frameColor} rotation={[-Math.PI / 2, 0, 0]} scale={[112.962, 100, 100]} />
        <Edge geometry={nodes.stem_dark_metal_0.geometry} color={frameColor} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
        <Edge geometry={nodes.handlebar_holder_frame_0.geometry} color={frameColor} position={[3.619, 58.421, 40.033]} rotation={[-1.857, 0, 0]} scale={1.833} />
        <Edge geometry={nodes.handlebars_dark_metal_0.geometry} color={frameColor} position={[0, 81.807, 39.658]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={1.32} />
        <Edge geometry={nodes.handles_pedals_0.geometry} color={frameColor} position={[30.7, 106.196, 30.912]} rotation={[0, 1.527, -Math.PI / 2]} scale={1.32} />
        <Edge geometry={nodes.handlebars001_dark_metal_0.geometry} color={frameColor} position={[0, 93.882, 34.114]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[0.929, 0.929, 1.295]} />
        <Edge geometry={nodes.pedals_pedals_0.geometry} color={frameColor} position={[16.046, 16.529, -15.957]} rotation={[Math.PI / 2, 0, 0]} scale={[0.632, 0.681, 0.693]} />
        <Edge geometry={nodes.pedals001_pedals_0.geometry} color={frameColor} position={[-16.063, 52.541, -15.972]} rotation={[Math.PI / 2, 0, 0]} scale={[0.632, 0.681, 0.693]} />
        <Edge geometry={nodes.front_wheel_wheels_outter_0.geometry} color={frameColor} position={[0, 29.459, 52.358]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[23.709, 23.709, 26.401]} />
        <Edge geometry={nodes.sprocket_cover_dark_metal_0.geometry} color={frameColor} position={[-5.265, 34.534, -15.896]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[7.062, 7.062, 0.321]} />
        <Edge geometry={nodes.sprocket_light_metal_0.geometry} color={frameColor} position={[-4.455, 34.534, -15.896]} rotation={[-1.423, Math.PI / 2, 0]} scale={1.378} />
        <Edge geometry={nodes.Cylinder_light_metal_0.geometry} color={frameColor} position={[-4.471, 29.294, -56.322]} rotation={[-1.708, Math.PI / 2, 0]} scale={[2.575, 2.575, 0.094]} />
        <Edge geometry={nodes.wheels_spirals_bck_light_metal_0.geometry} color={frameColor} position={[0, 29.459, -56.24]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={22.24} />
        <Edge geometry={nodes.wheels_spirals_fr_light_metal_0.geometry} color={frameColor} position={[0, 29.459, 52.358]} rotation={[0.63, -Math.PI / 2, 0]} scale={22.24} />
        <Edge geometry={nodes.back_wheel_wheels_outter_0.geometry} color={frameColor} position={[0, 29.459, -56.24]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[23.709, 23.709, 26.401]} />
      </group>
    </group>
  );
}

useGLTF.preload('/public/models/bmx2.glb');