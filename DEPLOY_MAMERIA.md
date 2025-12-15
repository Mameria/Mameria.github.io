# 🚀 Деплой сайта тортов на mameria.github.io

## 📋 Пошаговая инструкция для вашего репозитория

### 1. Подготовка файлов

```bash
# Перейдите в папку с проектом
cd cake-website

# Установите зависимости
npm install

# Соберите проект
npm run build
```

### 2. Загрузка в ваш репозиторий

```bash
# Клонируйте ваш репозиторий (если еще не сделали)
git clone https://github.com/Mameria/Mameria.github.io.git
cd Mameria.github.io

# Скопируйте все файлы из папки cake-website в корень репозитория
# (все файлы: src/, public/, package.json, vite.config.js и т.д.)

# Добавьте файлы в git
git add .
git commit -m "Add cake website"
git push origin main
```

### 3. Настройка GitHub Pages

1. **Зайдите в ваш репозиторий:** https://github.com/Mameria/Mameria.github.io
2. **Перейдите в Settings** (вкладка в верхнем меню)
3. **Найдите раздел "Pages"** в левом меню
4. **Выберите Source:** "GitHub Actions"
5. **Сохраните настройки**

### 4. Настройка форм (обязательно!)

1. **Зайдите на** https://formspree.io
2. **Зарегистрируйтесь** бесплатно
3. **Создайте форму** "Contact Form"
4. **Скопируйте Form ID** (например: `xpzgkqyw`)
5. **Откройте файл** `src/services/formService.js`
6. **Замените строку:**
   ```javascript
   const FORMSPREE_CONTACT_URL = 'https://formspree.io/f/YOUR_FORM_ID'
   ```
   на:
   ```javascript
   const FORMSPREE_CONTACT_URL = 'https://formspree.io/f/ВАШ_FORM_ID'
   ```

### 5. Автоматический деплой готов!

После push в main ветку GitHub Actions автоматически:
- Установит зависимости
- Соберет проект
- Задеплоит на GitHub Pages

## 🌐 Ваш сайт будет доступен на:

**https://mameria.github.io**

## 🔧 Быстрые команды для обновления

Создайте файл `update.bat` в корне репозитория:

```batch
@echo off
echo 🧁 Обновление сайта тортов
npm run build
git add .
git commit -m "Update: %date% %time%"
git push origin main
echo ✅ Сайт обновлен!
pause
```

Теперь для обновления сайта просто запускайте `update.bat`

## 📱 Что получите:

- ✅ Сайт на **mameria.github.io**
- ✅ Автоматические обновления
- ✅ HTTPS сертификат
- ✅ Быстрая загрузка
- ✅ Мобильная адаптивность
- ✅ Рабочие формы заказа

## 🆘 Если что-то не работает:

1. **Проверьте GitHub Actions** в вашем репозитории
2. **Убедитесь, что Pages включены** в настройках
3. **Проверьте, что файлы загружены** в main ветку
4. **Подождите 5-10 минут** после первого деплоя

## 📞 Следующие шаги:

1. **Замените контакты** на реальные в файлах
2. **Добавьте реальные фото** тортов
3. **Настройте Formspree** для форм
4. **Протестируйте сайт** на мобильных устройствах