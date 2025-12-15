import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🧁</span>
              <span className="logo-text">Домашние Тортики</span>
            </div>
            <p className="footer-description">
              Создаем сладкие моменты вашей жизни с 2019 года. 
              Каждый торт — это произведение искусства.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Навигация</h4>
            <ul className="footer-links">
              <li><Link to="/">Главная</Link></li>
              <li><Link to="/catalog">Каталог</Link></li>
              <li><Link to="/contacts">Контакты</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Контакты</h4>
            <div className="contact-info">
              <p>📞 +7 (999) 123-45-67</p>
              <p>📧 info@cakes.ru</p>
              <p>📍 г. Москва, ул. Сладкая, 15</p>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Режим работы</h4>
            <div className="work-hours">
              <p>Пн-Пт: 9:00 - 20:00</p>
              <p>Сб-Вс: 10:00 - 18:00</p>
              <p className="note">Заказы принимаем круглосуточно</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Домашние Тортики. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer