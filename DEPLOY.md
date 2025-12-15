# 🚀 Деплой сайта "Домашние Тортики"

## 📋 Подготовка к деплою

### 1. Сборка фронтенда
```bash
cd cake-website
npm install
npm run build
```

### 2. Установка зависимостей сервера
```bash
cd server
npm install
```

## 🌐 Варианты деплоя

### Вариант 1: Обычный хостинг (Shared hosting)

**Подходит для:** Timeweb, Beget, Hostland

1. **Загрузите файлы:**
   - Содержимое папки `dist/` → в корень сайта
   - Файлы из папки `server/` → в папку на сервере

2. **Настройте Node.js** (если поддерживается)
   - Укажите `server/server.js` как главный файл
   - Установите зависимости через панель управления

3. **Альтернатива без Node.js:**
   - Используйте только статические файлы из `dist/`
   - Формы будут работать через mailto или внешние сервисы

### Вариант 2: VPS/Dedicated сервер

**Подходит для:** любой VPS с Ubuntu/CentOS

```bash
# Установка Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Клонирование и настройка
git clone <your-repo>
cd cake-website
npm install
npm run build

cd server
npm install

# Запуск с PM2
sudo npm install -g pm2
pm2 start server.js --name "cake-website"
pm2 startup
pm2 save

# Настройка Nginx
sudo nano /etc/nginx/sites-available/cake-website
```

**Конфиг Nginx:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Вариант 3: Облачные платформы

#### Railway.app (рекомендуется)
1. Подключите GitHub репозиторий
2. Railway автоматически определит Node.js проект
3. Добавьте переменную окружения: `PORT=3000`

#### Render.com
1. Создайте Web Service
2. Build Command: `npm install && npm run build && cd server && npm install`
3. Start Command: `cd server && npm start`

#### Heroku
```bash
# Создание приложения
heroku create your-cake-website

# Настройка buildpack
heroku buildpacks:add heroku/nodejs

# Деплой
git push heroku main
```

## 📁 Структура файлов на сервере

```
/var/www/cake-website/
├── dist/                 # Собранный React (статика)
├── server/
│   ├── server.js        # Основной сервер
│   ├── package.json     # Зависимости сервера
│   ├── orders/          # Папка для заказов
│   └── contacts/        # Папка для сообщений
└── logs/                # Логи (создается автоматически)
```

## 🔧 Настройки для продакшена

### Переменные окружения
```bash
# .env файл в папке server/
PORT=3000
NODE_ENV=production
ADMIN_EMAIL=your-email@domain.com
```

### Безопасность
- Настройте HTTPS через Let's Encrypt
- Ограничьте доступ к папкам `orders/` и `contacts/`
- Настройте регулярные бэкапы

## 📧 Уведомления о заказах

Для получения уведомлений на email добавьте в `server.js`:

```javascript
// Установите: npm install nodemailer
const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
})

// В обработчике заказов добавьте отправку email
```

## 🎯 Готово к запуску!

После деплоя ваш сайт будет:
- ✅ Принимать заказы через формы
- ✅ Сохранять данные в файлы
- ✅ Работать на мобильных устройствах
- ✅ Готов к подключению платежей