import { useCallback, useEffect, useState } from 'react'
import { fetchOrders, OrdersError } from '../api/orders'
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
        console.error(error)
        setState({
          status: 'error',
          message:
            error instanceof OrdersError ? error.message : 'حدث خطأ غير متوقع. أعد المحاولة.',
        })
      })

    return () => controller.abort()
  }, [attempt])

  return { state, retry }
}
