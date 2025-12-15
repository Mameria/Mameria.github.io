# 🚀 Деплой на GitHub Pages

## 📋 Пошаговая инструкция

### 1. Подготовка репозитория

```bash
# Создайте репозиторий на GitHub с названием cake-website
# Клонируйте к себе
git clone https://github.com/YOUR_USERNAME/cake-website.git
cd cake-website

# Скопируйте все файлы проекта в папку
# Инициализируйте git (если нужно)
git init
git add .
git commit -m "Initial commit: cake website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cake-website.git
git push -u origin main
```

### 2. Настройка GitHub Pages

1. **Зайдите в настройки репозитория** на GitHub
2. **Перейдите в раздел "Pages"**
3. **Выберите источник:** GitHub Actions
4. **Сохраните настройки**

### 3. Настройка форм (обязательно!)

Поскольку GitHub Pages не поддерживает серверный код, формы работают через внешние сервисы:

#### Вариант A: Formspree (рекомендуется)

1. **Зайдите на** https://formspree.io
2. **Зарегистрируйтесь** бесплатно
3. **Создайте 2 формы:**
   - "Контактная форма" 
   - "Заказы тортов"
4. **Скопируйте Form ID** каждой формы
5. **Откройте файл** `src/services/formService.js`
6. **Замените** YOUR_FORM_ID на реальные ID:

```javascript
const FORMSPREE_CONTACT_URL = 'https://formspree.io/f/xpzgkqyw'  // ваш ID
const FORMSPREE_ORDER_URL = 'https://formspree.io/f/xanotherID'  // ваш ID
```

#### Вариант B: Только email (без настройки)

Если не хотите настраивать Formspree, формы будут открывать почтовый клиент пользователя.

### 4. Обновление базового URL

В файле `vite.config.js` замените `/cake-website/` на название вашего репозитория:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPO_NAME/',  // замените на название репозитория
})
```

### 5. Деплой

#### Автоматический (рекомендуется)
После push в main ветку GitHub Actions автоматически соберет и задеплоит сайт.

#### Ручной
```bash
npm install
npm run build
npm run deploy:gh
```

### 6. Проверка

Сайт будет доступен по адресу:
`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## 🔧 Настройки для продакшена

### Обновите контакты
В файлах замените тестовые контакты на реальные:
- `src/components/Footer/Footer.jsx`
- `src/pages/ContactsPage/ContactsPage.jsx`
- `src/services/formService.js`

### Добавьте реальные изображения
Замените эмодзи на фотографии тортов:
1. Добавьте изображения в папку `public/images/`
2. Обновите компоненты для использования реальных фото

### Настройте SEO
Обновите `index.html`:
```html
<title>Ваше название кондитерской</title>
<meta name="description" content="Домашние торты на заказ">
<meta name="keywords" content="торты, кондитерская, заказ тортов">
```

## 📱 Результат

После деплоя у вас будет:
- ✅ Красивый адаптивный сайт
- ✅ Рабочие формы заказа и контактов  
- ✅ Автоматические обновления при push
- ✅ Бесплатный хостинг
- ✅ HTTPS из коробки
- ✅ Быстрая загрузка

## 🆘 Решение проблем

**Сайт не открывается:**
- Проверьте настройки Pages в репозитории
- Убедитесь что GitHub Actions успешно выполнился

**Формы не работают:**
- Настройте Formspree согласно инструкции
- Проверьте правильность Form ID

**Стили сломались:**
- Проверьте правильность base URL в vite.config.js

**Нужна помощь:**
- Создайте Issue в репозитории
- Проверьте логи GitHub Actions