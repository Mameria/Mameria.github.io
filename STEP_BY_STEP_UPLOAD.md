# 📤 Пошаговая загрузка файлов в GitHub

## 🚨 Если файлы не загружаются - делаем так:

### Шаг 1: Создайте основные файлы через GitHub

1. **На странице репозитория нажмите "Create new file"**
2. **Создайте файлы в таком порядке:**

#### 1. package.json
```json
{
  "name": "cake-website",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.1"
  },
  "devDependencies": {
    "@types/react": "^18.0.27",
    "@types/react-dom": "^18.0.10",
    "@vitejs/plugin-react": "^3.1.0",
    "vite": "^4.1.0",
    "gh-pages": "^5.0.0"
  }
}
```

#### 2. index.html
```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Домашние Тортики - Сладкие моменты жизни</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

#### 3. vite.config.js
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
```

### Шаг 2: Создайте папки и файлы

**Создавайте файлы с путями:**
- `src/main.jsx`
- `src/App.jsx`
- `src/index.css`
- `.github/workflows/deploy.yml`
- `public/CNAME`

### Шаг 3: Альтернативный способ

Если ничего не работает:

1. **Скачайте GitHub Desktop:** https://desktop.github.com/
2. **Клонируйте репозиторий** через GitHub Desktop
3. **Скопируйте файлы** в локальную папку
4. **Сделайте commit** через GitHub Desktop

### Шаг 4: Через командную строку

```bash
# Установите Git если нет
# Клонируйте репозиторий
git clone https://github.com/Mameria/Mameria.github.io.git
cd Mameria.github.io

# Скопируйте файлы вручную в эту папку
# Затем:
git add .
git commit -m "Add cake website"
git push origin main
```

## 🆘 Если ничего не помогает:

1. **Создайте новый репозиторий** с другим названием
2. **Попробуйте загрузить один файл** для теста
3. **Проверьте размер файлов** (GitHub ограничивает до 100MB)
4. **Убедитесь что вы залогинены** в GitHub