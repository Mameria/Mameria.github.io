const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')
const multer = require('multer')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Создаем папки если их нет
const ordersDir = path.join(__dirname, 'orders')
const contactsDir = path.join(__dirname, 'contacts')

if (!fs.existsSync(ordersDir)) {
  fs.mkdirSync(ordersDir, { recursive: true })
}

if (!fs.existsSync(contactsDir)) {
  fs.mkdirSync(contactsDir, { recursive: true })
}

// Статические файлы (собранный React)
app.use(express.static(path.join(__dirname, '../dist')))

// Обработка формы контактов
app.post('/contact', (req, res) => {
  const { name, phone, email, message } = req.body
  
  const contactData = {
    timestamp: new Date().toISOString(),
    name,
    phone,
    email,
    message
  }

  const filename = `contact_${Date.now()}.json`
  const filepath = path.join(contactsDir, filename)
  
  fs.writeFileSync(filepath, JSON.stringify(contactData, null, 2))
  
  console.log('Новое сообщение:', contactData)
  res.json({ success: true, message: 'Сообщение отправлено!' })
})

// Обработка заказов
app.post('/order', (req, res) => {
  const orderData = {
    timestamp: new Date().toISOString(),
    ...req.body
  }

  const filename = `order_${Date.now()}.json`
  const filepath = path.join(ordersDir, filename)
  
  fs.writeFileSync(filepath, JSON.stringify(orderData, null, 2))
  
  console.log('Новый заказ:', orderData)
  res.json({ success: true, message: 'Заказ принят!' })
})// В
се остальные маршруты отдают React приложение
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'))
})

// Запуск сервера
app.listen(PORT, () => {
  console.log(`🧁 Сервер запущен на порту ${PORT}`)
  console.log(`📁 Заказы сохраняются в: ${ordersDir}`)
  console.log(`📧 Сообщения сохраняются в: ${contactsDir}`)
})