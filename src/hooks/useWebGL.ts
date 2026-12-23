import { useEffect, useState } from 'react'

export function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function useWebGL() {
  const [ok, setOk] = useState(true)

  useEffect(() => {
    setOk(detectWebGL())
  }, [])

  return ok
}
