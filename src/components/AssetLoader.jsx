import { useEffect, useState } from 'react';
import { useGLTF, useProgress, useTexture } from '@react-three/drei';

const MODEL_ASSETS = [
  '/models/bicycle.glb',
  '/models/bicycleroadster.glb',
  '/models/bmx2.glb',
  '/models/mountain_bike.glb',
  '/models/samoilov_track_bicycle.glb',
];
const TEXTURE_ASSETS = ['/textures/Carbon_Fiber_001_basecolor.jpg'];

export default function AssetLoader({ onReady }) {
  const { active, errors, loaded, progress, total } = useProgress();
  const [complete, setComplete] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    useGLTF.preload(MODEL_ASSETS);
    useTexture.preload(TEXTURE_ASSETS);
  }, []);

  useEffect(() => {
    if (
      complete ||
      active ||
      errors.length > 0 ||
      total === 0 ||
      loaded < total ||
      progress < 100
    ) {
      return;
    }

    const completionTimeout = window.setTimeout(() => {
      setComplete(true);
      onReady();
    }, 0);

    return () => window.clearTimeout(completionTimeout);
  }, [active, complete, errors.length, loaded, onReady, progress, total]);

  useEffect(() => {
    if (!complete) return;

    const timeout = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timeout);
  }, [complete]);

  if (!visible) return null;

  const percentage = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      role={errors.length ? 'alert' : 'status'}
      aria-live="polite"
      className="fixed inset-0 z-[200] flex items-center justify-center px-6"
      style={{
        background: 'var(--graphite)',
        color: 'var(--paper)',
        opacity: complete ? 0 : 1,
        pointerEvents: complete ? 'none' : 'auto',
        transition: 'opacity 500ms ease',
      }}
    >
      <div className="w-full max-w-sm">
        <div
          className="mb-10 flex items-center justify-between text-xs uppercase tracking-[0.2em]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span>FORME</span>
          <span style={{ color: 'var(--red)' }}>3D SYSTEMS</span>
        </div>

        <h1 className="text-2xl font-semibold">Preparing your ride</h1>
        <p className="mt-3 text-sm" style={{ color: '#a4a6aa' }}>
          Loading bike models and finishes
        </p>

        <div
          className="mt-8 h-1 overflow-hidden rounded-full"
          style={{ background: 'rgba(255,255,255,0.12)' }}
          role="progressbar"
          aria-label="Loading 3D assets"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={errors.length ? undefined : percentage}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${percentage}%`,
              background: 'var(--red)',
              transition: 'width 250ms ease',
            }}
          />
        </div>

        <div
          className="mt-3 flex justify-between text-xs"
          style={{ color: '#a4a6aa', fontFamily: 'var(--font-mono)' }}
        >
          <span>{errors.length ? 'ASSET LOAD FAILED' : 'LOADING ASSETS'}</span>
          <span>{errors.length ? '!' : `${percentage}%`}</span>
        </div>

        {errors.length > 0 && (
          <p className="mt-5 text-sm" style={{ color: 'var(--paper)' }}>
            Some 3D assets could not be loaded. Check your connection and refresh to try again.
          </p>
        )}
      </div>
    </div>
  );
}
