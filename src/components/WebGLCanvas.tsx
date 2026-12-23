import { Canvas } from '@react-three/fiber'
import type { ReactNode } from 'react'
import { useWebGL } from '../hooks/useWebGL'

export function WebGLCanvas({
  children,
  fallback,
  camera = { position: [0, 0, 6], fov: 45 },
  label,
}: {
  children: ReactNode
  fallback: ReactNode
  camera?: { position: [number, number, number]; fov: number }
  label: string
}) {
  const webgl = useWebGL()
  if (!webgl) {
    return <div className="fallback">{fallback}</div>
  }
  return (
    <div className="canvas-frame" role="img" aria-label={label}>
      <Canvas
        camera={camera}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        {children}
      </Canvas>
    </div>
  )
}
