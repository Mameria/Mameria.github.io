# ⚡ Быстрый старт для mameria.github.io

## 🚀 Деплой за 3 шага:

### 1. Скопируйте файлы в ваш репозиторий
```bash
# Клонируйте ваш репозиторий
git clone https://github.com/Mameria/Mameria.github.io.git
cd Mameria.github.io

# Скопируйте ВСЕ файлы из папки cake-website в корень
# Структура должна быть:
# Mameria.github.io/
# ├── src/
# ├── public/
# ├── package.json
# ├── vite.config.js
# └── остальные файлы...
```

### 2. Загрузите на GitHub
```bash
git add .
git commit -m "Add cake website"
git push origin main
```

### 3. Включите GitHub Pages
- Зайдите в Settings репозитория
- Найдите раздел "Pages"
- Выберите Source: "GitHub Actions"
- Сохраните

## 🎉 Готово!

Сайт будет доступен на: **https://mameria.github.io**

## 🔧 Настройка форм (2 минуты):

1. Зайдите на https://formspree.io
2. Создайте бесплатный аккаунт
3. Создайте форму
4. Скопируйте Form ID
5. Замените в файле `src/services/formService.js`:
   ```javascript
   const FORMSPREE_CONTACT_URL = 'https://formspree.io/f/ВАШ_ID'
   ```

## 📱 Для обновлений:
Просто запускайте `update-site.bat` после изменений!

**Время деплоя: 5 минут**
**Ваш адрес: mameria.github.io**