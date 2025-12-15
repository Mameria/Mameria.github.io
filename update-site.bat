@echo off
echo 🧁 Обновление сайта "Домашние Тортики"
echo.

echo 🔨 Сборка проекта...
call npm run build

echo 📤 Отправка обновлений на GitHub...
git add .
git commit -m "Update site: %date% %time%"
git push origin main

echo.
echo ✅ Сайт обновлен! Изменения появятся через 2-3 минуты на:
echo https://mameria.github.io/
echo.
pause