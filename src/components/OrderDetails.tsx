import { useEffect, useRef } from 'react'
import type { Order } from '../types/order'
import { formatAmount, formatDateTime } from '../utils/format'
import { itemsSubtotal, lineTotal } from '../utils/orderTotals'
import { telHref } from '../utils/route'
import { StatusBadge } from './StatusBadge'
import './OrderDetails.css'

interface OrderDetailsProps {
  order: Order
}

export function OrderDetails({ order }: OrderDetailsProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [order.id])

  return (
    <article className="order">
      <header className="order__head">
        <div className="order__heading">
          <h2 className="order__title" ref={headingRef} tabIndex={-1}>
            {order.customer}
          </h2>
          <StatusBadge status={order.status} />
        </div>
        <p className="order__meta">
          <span className="order-id" dir="ltr">
            {order.id}
          </span>
          <time dateTime={order.created_at}>{formatDateTime(order.created_at)}</time>
        </p>
      </header>

      <div className="order__grid">
        <section className="card card--contact" aria-labelledby="contact-title">
          <h3 className="card__title" id="contact-title">
            بيانات الزبون
          </h3>
          <dl className="facts">
            <div>
              <dt>الهاتف</dt>
              <dd>
                <span className="order-id" dir="ltr">
                  {order.phone}
                </span>
              </dd>
            </div>
            <div>
              <dt>العنوان</dt>
              <dd>{order.address}</dd>
            </div>
          </dl>
          <a className="button button--block" href={telHref(order.phone)}>
            اتصل بالزبون
          </a>
        </section>

        <section className="card card--items" aria-labelledby="items-title">
          <h3 className="card__title" id="items-title">
            عناصر الطلب
          </h3>
          <ul className="lines">
            {order.items.map((item, index) => (
              <li key={`${item.name}-${index}`} className="lines__row">
                <span className="lines__name">{item.name}</span>
                <span className="lines__total">{formatAmount(lineTotal(item))}</span>
                <span className="lines__detail">
                  {item.qty} × {formatAmount(item.price)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="totals">
            <div className="totals__row">
              <dt>المجموع الفرعي</dt>
              <dd>{formatAmount(itemsSubtotal(order.items))}</dd>
            </div>
            <div className="totals__row">
              <dt>رسوم التوصيل</dt>
              <dd>{formatAmount(order.delivery_fee)}</dd>
            </div>
            <div className="totals__row totals__row--grand">
              <dt>الإجمالي</dt>
              <dd>{formatAmount(order.total)}</dd>
            </div>
          </dl>
        </section>

        <section className="card card--timeline" aria-labelledby="timeline-title">
          <h3 className="card__title" id="timeline-title">
            مراحل الطلب
          </h3>
          <ol className="timeline">
            {order.timeline.map((step, index) => (
              <li
                key={`${step.step}-${index}`}
                className="timeline__step"
                data-current={index === order.timeline.length - 1 || undefined}
              >
                <span className="timeline__name">{step.step}</span>
                <time className="timeline__time" dateTime={step.at}>
                  {formatDateTime(step.at)}
                </time>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}
