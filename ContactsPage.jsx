import './ContactsPage.css'
import ContactForm from './ContactForm'

const ContactsPage = () => {
  return (
    <div className="contacts-page">
      <div className="container">
        <div className="contacts-header">
          <h1 className="page-title">Контакты</h1>
          <p className="page-subtitle">
            Свяжитесь с нами любым удобным способом
          </p>
        </div>

        <div className="contacts-content">
          <div className="contact-info">
            <div className="contact-card">
              <h3>📞 Телефон</h3>
              <p>+7 (999) 123-45-67</p>
              <small>Звонки принимаем с 9:00 до 20:00</small>
            </div>

            <div className="contact-card">
              <h3>📧 Email</h3>
              <p>info@cakes.ru</p>
              <small>Отвечаем в течение 2 часов</small>
            </div>

            <div className="contact-card">
              <h3>📍 Адрес</h3>
              <p>г. Москва, ул. Сладкая, 15</p>
              <small>Самовывоз и консультации</small>
            </div>

            <div className="contact-card">
              <h3>⏰ Режим работы</h3>
              <p>Пн-Пт: 9:00 - 20:00</p>
              <p>Сб-Вс: 10:00 - 18:00</p>
              <small>Заказы принимаем круглосуточно</small>
            </div>
          </div>

          <div className="contact-form">
            <h3>Напишите нам</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactsPage