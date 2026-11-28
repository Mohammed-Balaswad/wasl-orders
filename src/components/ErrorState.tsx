import { useState } from 'react'
import { Button } from './Button'
import './StateMessage.css'

interface ErrorStateProps {
  message: string
  details: string
  onRetry: () => void
}

export function ErrorState({ message, details, onRetry }: ErrorStateProps) {
  const [copied, setCopied] = useState(false)

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(`${new Date().toISOString()} ${details}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="state-message" role="alert">
      <h2 className="state-message__title">لا يمكن عرض الطلبات الآن</h2>
      <p className="state-message__text">{message}</p>
      <div className="state-message__actions">
        <Button onClick={onRetry}>إعادة المحاولة</Button>
        <Button variant="quiet" onClick={copyDetails}>
          {copied ? 'تم النسخ' : 'انسخ تفاصيل الخطأ'}
        </Button>
      </div>
    </div>
  )
}
