import { useState } from 'react'
import { submitOrderForm } from '../../services/formService'

const OrderForm = ({ cake }) => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    cakeId: cake.id,
    cakeName: cake.name,
    customerName: '',
    phone: '',
    email: '',
    deliveryDate: '',
    deliveryType: 'pickup',
    address: '',
    weight: '1',
    specialRequests: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const calculatePrice = () => {
    const basePrice = cake.price
    const weight = parseFloat(formData.weight)
    return Math.round(basePrice * weight)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const orderData = {
      ...formData,
      totalPrice: calculatePrice(),
      orderDate: new Date().toISOString()
    }
    
    try {
      const result = await submitOrderForm(orderData)
      
      if (result.success) {
        setSubmitMessage(result.message)
        setShowForm(false)
      } else {
        setSubmitMessage('Ошибка оформления заказа. Попробуйте позже.')
      }
    } catch (error) {
      setSubmitMessage('Ошибка оформления заказа. Попробуйте позже.')
    }
    
    setIsSubmitting(false)
  }

  if (!showForm) {
    return (
      <div>
        {submitMessage && (
          <div className={`submit-message ${submitMessage.includes('Ошибка') ? 'error' : 'success'}`}>
            {submitMessage}
          </div>
        )}
        <button 
          className="btn btn-primary btn-large"
          onClick={() => setShowForm(true)}
        >
          Заказать торт
        </button>
      </div>
    )
  }  
return (
    <div className="order-form">
      <h3>Оформление заказа</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Ваше имя *</label>
            <input 
              type="text" 
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label>Телефон *</label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Дата получения *</label>
            <input 
              type="date" 
              name="deliveryDate"
              value={formData.deliveryDate}
              onChange={handleChange}
              min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
              required 
            />
          </div>
          <div className="form-group">
            <label>Вес торта (кг) *</label>
            <select 
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              required
            >
              <option value="1">1 кг</option>
              <option value="1.5">1.5 кг</option>
              <option value="2">2 кг</option>
              <option value="2.5">2.5 кг</option>
              <option value="3">3 кг</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Способ получения *</label>
          <div className="radio-group">
            <label className="radio-label">
              <input 
                type="radio" 
                name="deliveryType"
                value="pickup"
                checked={formData.deliveryType === 'pickup'}
                onChange={handleChange}
              />
              Самовывоз (бесплатно)
            </label>
            <label className="radio-label">
              <input 
                type="radio" 
                name="deliveryType"
                value="delivery"
                checked={formData.deliveryType === 'delivery'}
                onChange={handleChange}
              />
              Доставка (+300 ₽)
            </label>
          </div>
        </div>

        {formData.deliveryType === 'delivery' && (
          <div className="form-group">
            <label>Адрес доставки *</label>
            <input 
              type="text" 
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Укажите полный адрес"
              required 
            />
          </div>
        )}

        <div className="form-group">
          <label>Особые пожелания</label>
          <textarea 
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            placeholder="Аллергии, пожелания к оформлению..."
            rows="3"
          />
        </div>

        <div className="order-summary">
          <div className="total-price">
            Итого: {calculatePrice()} ₽
            {formData.deliveryType === 'delivery' && ' + 300 ₽ доставка'}
          </div>
        </div>

        <div className="form-buttons">
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => setShowForm(false)}
          >
            Отмена
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Оформляем...' : 'Оформить заказ'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default OrderForm