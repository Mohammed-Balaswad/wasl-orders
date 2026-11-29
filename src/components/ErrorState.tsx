import { Button } from './Button'
import './StateMessage.css'

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="state-message" role="alert">
      <h2 className="state-message__title">لا يمكن عرض الطلبات الآن</h2>
      <p className="state-message__text">{message}</p>
      <div className="state-message__actions">
        <Button onClick={onRetry}>إعادة المحاولة</Button>
      </div>
    </div>
  )
}
