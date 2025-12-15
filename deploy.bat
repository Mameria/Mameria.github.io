@echo off
echo 🧁 Деплой сайта "Домашние Тортики" на GitHub Pages
echo.

echo 📦 Установка зависимостей...
call npm install

echo 🔨 Сборка проекта...
call npm run build

echo 📤 Отправка на GitHub...
git add .
git commit -m "Update: %date% %time%"
git push origin main

echo.
echo ✅ Готово! Сайт будет доступен через несколько минут на:
echo https://mameria.github.io/
echo.
echo 🔧 Не забудьте настроить Formspree для работы форм!
echo Инструкция в файле GITHUB_PAGES_DEPLOY.md
pause