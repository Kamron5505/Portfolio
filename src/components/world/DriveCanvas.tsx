'use client';

import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import type { QualityTier } from '@/lib/device-tier';
import { createWeather } from './weather';
import { createBillboards, createWorld, type Billboard, type WorldName } from './worlds';

type SceneProps = {
  world: WorldName;
  low: boolean;
  /** Сдвиг точки схода в долях экрана: машина на обложке стоит правее центра. */
  shift: [number, number];
  /** Положение на дороге задаёт скролл; без него машина едет сама. */
  position?: RefObject<number>;
  boards?: Billboard[];
  onBoard?: (index: number) => void;
  onReady?: () => void;
};

const SPEED = 7;

function Scene({ world, low, shift, position, boards, onBoard, onReady }: SceneProps) {
  const { scene, camera, size } = useThree();
  const built = useMemo(() => createWorld(world, low), [world, low]);
  const weather = useMemo(() => createWeather(world, low), [world, low]);
  const signs = useMemo(() => (boards ? createBillboards(boards, low) : null), [boards, low]);
  const y = useRef(position?.current ?? 0);
  const look = useRef(0);
  const frames = useRef(0);

  useEffect(() => {
    frames.current = 0;
    scene.fog = built.fog;
    return () => {
      scene.fog = null;
      built.dispose();
    };
  }, [scene, built]);
  useEffect(() => () => weather?.dispose(), [weather]);
  useEffect(() => () => signs?.dispose(), [signs]);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.rotation.order = 'ZYX';
    // На узком экране поле зрения шире, иначе от улицы остаётся одна дорога.
    cam.fov = size.width < size.height ? 68 : 58;
    cam.aspect = size.width / size.height;
    cam.setViewOffset(size.width, size.height, -size.width * shift[0], -size.height * shift[1], size.width, size.height);
  }, [camera, size, shift]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (position) y.current += (position.current - y.current) * Math.min(1, dt * 7);
    // Машина повёрнута к зрителю, поэтому вперёд для неё — это к камере.
    else y.current -= dt * SPEED;
    look.current += (state.pointer.x - look.current) * Math.min(1, dt * 3);
    camera.position.set(look.current * 0.5, y.current, 2);
    camera.rotation.set(Math.PI / 2, 0, -look.current * 0.025);
    built.update(y.current, state.clock.elapsedTime);
    if (weather) {
      weather.follow.position.y = y.current;
      weather.batch.update(dt);
    }
    // Первые кадры уходят на компиляцию шейдеров: показываем сцену после них.
    if (++frames.current === 4) onReady?.();
  });

  const hover = (on: boolean) => () => {
    document.body.style.cursor = on ? 'pointer' : '';
  };

  return (
    <>
      <primitive object={built.root} />
      {weather && (
        <>
          <primitive object={weather.follow} />
          <primitive object={weather.batch} />
        </>
      )}
      {signs && (
        <primitive
          object={signs.root}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            const hit = e.object.userData.index as number | undefined;
            if (hit !== undefined) {
              e.stopPropagation();
              onBoard?.(hit);
            }
          }}
          onPointerOver={hover(true)}
          onPointerOut={hover(false)}
        />
      )}
    </>
  );
}

const BLOOM: Record<WorldName, number> = { city: 0.5, gas: 0.6, desert: 0.15, roof: 0.3 };

/**
 * Один холст на сцену. Тянет за собой three, поэтому грузится только
 * динамическим импортом. Пока секция вне экрана, кадры не рисуются.
 */
export default function DriveCanvas({ tier, active, ...scene }: Omit<SceneProps, 'low'> & { tier: QualityTier; active: boolean }) {
  const high = tier === 'high';
  const [dpr, setDpr] = useState(high ? 1.5 : 1.25);
  const [fx, setFx] = useState(high);
  const degrade = () => {
    setDpr(1);
    setFx(false);
  };

  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, dpr]}
      shadows={high ? { type: THREE.PCFShadowMap } : false}
      camera={{ fov: 58, near: 0.3, far: 2500, position: [0, 0, 2] }}
      gl={{ antialias: !high, powerPreference: 'high-performance', stencil: false, toneMapping: THREE.NeutralToneMapping }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <PerformanceMonitor flipflops={3} onDecline={degrade} onFallback={degrade} />
      <Scene {...scene} low={!high} />
      {fx && (
        <EffectComposer multisampling={4} enableNormalPass={false}>
          <Bloom mipmapBlur intensity={BLOOM[scene.world]} luminanceThreshold={0.86} luminanceSmoothing={0.2} radius={0.7} />
          <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
