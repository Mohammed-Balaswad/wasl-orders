import { useEffect, useState } from 'react'

export type LoadingPhase = 'quiet' | 'status' | 'skeleton'

export function useLoadingPhase(active: boolean): LoadingPhase {
  const [phase, setPhase] = useState<LoadingPhase>('quiet')

  useEffect(() => {
    if (!active) return
    const statusTimer = setTimeout(() => setPhase('status'), 100)
    const skeletonTimer = setTimeout(() => setPhase('skeleton'), 1000)
    return () => {
      clearTimeout(statusTimer)
      clearTimeout(skeletonTimer)
      setPhase('quiet')
    }
  }, [active])

  return active ? phase : 'quiet'
}
