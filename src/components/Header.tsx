import './Header.css'

export function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="brand">
          <img className="brand__mark" src="/favicon.svg" alt="" width="32" height="32" />
          <span className="brand__name">وصّل</span>
        </div>
        <h1 className="header__title">طلبات التوصيل</h1>
        <p className="header__text">تابع طلبات الزبائن، وابحث عن أي طلب باسم الزبون.</p>
      </div>
    </header>
  )
}
