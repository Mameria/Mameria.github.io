import { useState } from 'react'
import { submitContactForm } from '../../services/formService'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const result = await submitContactForm(formData)
      
      if (result.success) {
        setSubmitMessage(result.message)
        setFormData({ name: '', phone: '', email: '', message: '' })
      } else {
        setSubmitMessage('Ошибка отправки. Попробуйте позже.')
      }
    } catch (error) {
      setSubmitMessage('Ошибка отправки. Попробуйте позже.')
    }
    
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <input 
          type="text" 
          name="name"
          placeholder="Ваше имя" 
          value={formData.name}
          onChange={handleChange}
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="tel" 
          name="phone"
          placeholder="Телефон" 
          value={formData.phone}
          onChange={handleChange}
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="email" 
          name="email"
          placeholder="Email" 
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <textarea 
          name="message"
          placeholder="Ваше сообщение" 
          rows="5" 
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>
      
      {submitMessage && (
        <div className={`submit-message ${submitMessage.includes('Ошибка') ? 'error' : 'success'}`}>
          {submitMessage}
        </div>
      )}
      
      <button 
        type="submit" 
        className="btn btn-primary btn-large"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Отправляем...' : 'Отправить сообщение'}
      </button>
    </form>
  )
}

export default ContactForm