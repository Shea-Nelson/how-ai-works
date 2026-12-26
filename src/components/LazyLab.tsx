import { Suspense, type ReactNode } from 'react'

export function LazyLab({
  children,
  label,
  framed = true,
}: {
  children: ReactNode
  label: string
  framed?: boolean
}) {
  return (
    <Suspense
      fallback={
        <div className={framed ? 'lab-frame fallback' : 'canvas-frame fallback'} role="status" aria-live="polite">
          {label}
        </div>
      }
    >
      {children}
    </Suspense>
  )
}
