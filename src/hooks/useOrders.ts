import { useCallback, useEffect, useState } from 'react'
import { fetchOrders } from '../api/orders'
import type { Order } from '../types/order'

export type OrdersState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; orders: Order[] }

export function useOrders() {
  const [state, setState] = useState<OrdersState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    fetchOrders(controller.signal)
      .then((orders) => setState({ status: 'success', orders }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message =
          error instanceof Error ? error.message : 'حدث خطأ غير متوقع.'
        setState({ status: 'error', message })
      })

    return () => controller.abort()
  }, [attempt])

  return { state, retry }
}
