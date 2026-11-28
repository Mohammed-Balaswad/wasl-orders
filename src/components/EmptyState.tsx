import type { EmptyContent } from '../utils/emptyContent'
import { Button } from './Button'
import './StateMessage.css'

interface EmptyStateProps {
  content: EmptyContent
  onAction: () => void
}

export function EmptyState({ content, onAction }: EmptyStateProps) {
  return (
    <div className="state-message">
      <h2 className="state-message__title">{content.title}</h2>
      <p className="state-message__text">{content.text}</p>
      <div className="state-message__actions">
        <Button onClick={onAction}>{content.actionLabel}</Button>
      </div>
    </div>
  )
}
