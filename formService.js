// Сервис для отправки форм без бэкенда

// Вариант 1: Отправка через Formspree (бесплатно до 50 форм/месяц)
const FORMSPREE_CONTACT_URL = 'https://formspree.io/f/YOUR_FORM_ID'
const FORMSPREE_ORDER_URL = 'https://formspree.io/f/YOUR_ORDER_FORM_ID'

// Вариант 2: Отправка через EmailJS (бесплатно до 200 писем/месяц)
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export const submitContactForm = async (formData) => {
  try {
    // Вариант с Formspree
    const response = await fetch(FORMSPREE_CONTACT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        _subject: 'Новое сообщение с сайта тортов'
      })
    })

    if (response.ok) {
      return { success: true, message: 'Сообщение отправлено!' }
    } else {
      throw new Error('Ошибка отправки')
    }
  } catch (error) {
    console.error('Ошибка отправки формы:', error)
    
    // Fallback: открыть почтовый клиент
    const subject = encodeURIComponent('Сообщение с сайта тортов')
    const body = encodeURIComponent(
      `Имя: ${formData.name}\n` +
      `Телефон: ${formData.phone}\n` +
      `Email: ${formData.email}\n\n` +
      `Сообщение:\n${formData.message}`
    )
    
    window.location.href = `mailto:info@cakes.ru?subject=${subject}&body=${body}`
    
    return { 
      success: true, 
      message: 'Откроется почтовый клиент для отправки сообщения' 
    }
  }
}

export const submitOrderForm = async (orderData) => {
  try {
    // Вариант с Formspree
    const response = await fetch(FORMSPREE_ORDER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...orderData,
        _subject: `Новый заказ торта: ${orderData.cakeName}`
      })
    })

    if (response.ok) {
      return { success: true, message: 'Заказ принят! Мы свяжемся с вами.' }
    } else {
      throw new Error('Ошибка отправки заказа')
    }
  } catch (error) {
    console.error('Ошибка отправки заказа:', error)
    
    // Fallback: открыть почтовый клиент
    const subject = encodeURIComponent(`Заказ торта: ${orderData.cakeName}`)
    const deliveryInfo = orderData.deliveryType === 'delivery' 
      ? `Доставка по адресу: ${orderData.address}` 
      : 'Самовывоз'
    
    const body = encodeURIComponent(
      `ЗАКАЗ ТОРТА\n\n` +
      `Торт: ${orderData.cakeName}\n` +
      `Вес: ${orderData.weight} кг\n` +
      `Цена: ${orderData.totalPrice} ₽\n\n` +
      `КЛИЕНТ:\n` +
      `Имя: ${orderData.customerName}\n` +
      `Телефон: ${orderData.phone}\n` +
      `Email: ${orderData.email}\n\n` +
      `ДОСТАВКА:\n` +
      `Дата: ${orderData.deliveryDate}\n` +
      `${deliveryInfo}\n\n` +
      `Особые пожелания:\n${orderData.specialRequests || 'Нет'}`
    )
    
    window.location.href = `mailto:orders@cakes.ru?subject=${subject}&body=${body}`
    
    return { 
      success: true, 
      message: 'Откроется почтовый клиент для отправки заказа' 
    }
  }
}

// Функция для настройки Formspree (инструкция)
export const setupFormspree = () => {
  console.log(`
🔧 НАСТРОЙКА FORMSPREE:

1. Зайдите на https://formspree.io
2. Зарегистрируйтесь бесплатно
3. Создайте 2 формы:
   - Контактная форма
   - Форма заказов
4. Скопируйте Form ID из каждой формы
5. Замените YOUR_FORM_ID в файле src/services/formService.js

Пример:
const FORMSPREE_CONTACT_URL = 'https://formspree.io/f/xpzgkqyw'
  `)
}