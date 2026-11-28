import { useEffect, useRef } from 'react'
import './SearchBar.css'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const focusOnSlash = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return
      event.preventDefault()
      inputRef.current?.focus()
    }
    document.addEventListener('keydown', focusOnSlash)
    return () => document.removeEventListener('keydown', focusOnSlash)
  }, [])

  const clear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="search">
      <label className="search__label" htmlFor="customer-search">
        بحث باسم الزبون
      </label>
      <div className="search__field">
        <svg
          className="search__icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id="customer-search"
          className="search__input"
          type="search"
          value={value}
          placeholder="مثال: فاطمة العريقي"
          autoComplete="off"
          enterKeyHint="search"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && value !== '') {
              event.preventDefault()
              onChange('')
            }
          }}
        />
        {value !== '' ? (
          <button className="search__clear" type="button" onClick={clear}>
            امسح
          </button>
        ) : (
          <kbd className="search__hint" aria-hidden="true">
            /
          </kbd>
        )}
      </div>
    </div>
  )
}
