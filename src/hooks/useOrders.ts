import { useCallback, useEffect, useState } from 'react'
import { fetchOrders, OrdersError } from '../api/orders'
import type { Order } from '../types/order'

export type OrdersState =
  | { status: 'loading' }
  | { status: 'error'; message: string; details: string }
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
        if (error instanceof OrdersError) {
          setState({ status: 'error', message: error.message, details: error.detail })
          return
        }
        setState({
          status: 'error',
          message: 'حدث خطأ غير متوقع. أعد المحاولة.',
          details: error instanceof Error ? error.message : String(error),
        })
      })

    return () => controller.abort()
  }, [attempt])

  return { state, retry }
}
