# 📤 Инструкция по загрузке файлов в GitHub

## 🚀 Быстрый способ (через веб-интерфейс):

1. **На странице GitHub нажмите "выберите файлы"**
2. **Перейдите в папку проекта:**
   ```
   C:\Users\Admin\Desktop\УРФУ\РТФ\курс 1\Визуальное программирование\SkillPath AI\cake-website\
   ```
3. **Выделите ВСЕ файлы и папки** (Ctrl+A)
4. **Перетащите в окно GitHub**
5. **Напишите:** "Add cake website"
6. **Нажмите "Commit changes"**

## 💻 Через командную строку:

```bash
# 1. Клонируйте репозиторий
git clone https://github.com/Mameria/Mameria.github.io.git
cd Mameria.github.io

# 2. Скопируйте файлы из cake-website в эту папку
# (все файлы: src/, public/, package.json и т.д.)

# 3. Добавьте файлы в git
git add .
git commit -m "Add cake website"
git push origin main
```

## 📁 Какие файлы копировать:

Из папки `cake-website/` скопируйте ВСЕ:
- ✅ src/ (папка с кодом)
- ✅ public/ (статические файлы)
- ✅ .github/ (настройки деплоя)
- ✅ package.json
- ✅ vite.config.js
- ✅ index.html
- ✅ README.md
- ✅ все остальные файлы

## ⚠️ Важно:
НЕ копируйте папку `cake-website` целиком!
Копируйте только СОДЕРЖИМОЕ этой папки.

## 🎯 Результат:
После загрузки структура должна быть:
```
Mameria.github.io/
├── src/
├── public/
├── package.json
├── vite.config.js
└── остальные файлы...
```

## 🌐 После загрузки:
1. Зайдите в Settings → Pages
2. Выберите Source: "GitHub Actions"
3. Сайт будет доступен на: https://mameria.github.io