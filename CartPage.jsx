import './CartPage.css'

const CartPage = () => {
  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Корзина</h1>
        
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Ваша корзина пуста</h2>
          <p>Добавьте торты из каталога, чтобы оформить заказ</p>
          <a href="/catalog" className="btn btn-primary">
            Перейти в каталог
          </a>
        </div>
      </div>
    </div>
  )
}

export default CartPage