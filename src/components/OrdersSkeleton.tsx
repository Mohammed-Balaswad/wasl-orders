import './OrdersSkeleton.css'

const ROWS = 6

export function OrdersSkeleton() {
  return (
    <ul className="skeleton" aria-hidden="true">
      {Array.from({ length: ROWS }, (_, index) => (
        <li key={index} className="skeleton__row">
          <span className="skeleton__block skeleton__block--id" />
          <span className="skeleton__block skeleton__block--name" />
          <span className="skeleton__block skeleton__block--amount" />
          <span className="skeleton__block skeleton__block--date" />
          <span className="skeleton__block skeleton__block--status" />
          <span className="skeleton__block skeleton__block--chevron" />
        </li>
      ))}
    </ul>
  )
}
