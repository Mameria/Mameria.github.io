# 📤 Продолжение загрузки файлов в GitHub

## 🚀 Способ 1: GitHub Desktop (самый удобный)

### Установка GitHub Desktop:
1. **Скачайте:** https://desktop.github.com/
2. **Установите** и войдите в аккаунт GitHub
3. **Клонируйте репозиторий:**
   - File → Clone repository
   - Выберите `Mameria/Mameria.github.io`
   - Выберите папку на компьютере

### Копирование файлов:
1. **Откройте папку репозитория** на компьютере
2. **Скопируйте ВСЕ файлы** из `cake-website/` в эту папку
3. **В GitHub Desktop увидите изменения**
4. **Напишите описание:** "Add React website files"
5. **Нажмите "Commit to main"**
6. **Нажмите "Push origin"**

## 🌐 Способ 2: Через веб-интерфейс

### Создание файлов по одному:
1. **Add file → Create new file**
2. **Создайте в таком порядке:**

#### 1. `.github/workflows/deploy.yml`
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Build
      run: npm run build

    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

#### 2. `src/main.jsx`
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

#### 3. `src/App.jsx`
```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import HomePage from './pages/HomePage/HomePage'
import CatalogPage from './pages/CatalogPage/CatalogPage'
import CakeDetailPage from './pages/CakeDetailPage/CakeDetailPage'
import CartPage from './pages/CartPage/CartPage'
import ContactsPage from './pages/ContactsPage/ContactsPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/cake/:id" element={<CakeDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
```

## 💻 Способ 3: Командная строка

```bash
# Клонируйте репозиторий
git clone https://github.com/Mameria/Mameria.github.io.git
cd Mameria.github.io

# Скопируйте файлы из cake-website в эту папку
# Затем:
git add .
git commit -m "Add complete React website"
git push origin main
```

## 📁 Какие файлы копировать:

### Обязательные файлы:
- ✅ `package.json` - зависимости
- ✅ `vite.config.js` - конфигурация
- ✅ `src/` - весь код React
- ✅ `public/` - статические файлы
- ✅ `.github/workflows/deploy.yml` - автодеплой

### Опциональные:
- `README.md` - описание проекта
- `.gitignore` - игнорируемые файлы

## 🎯 После загрузки:

1. **Измените настройки Pages:**
   - Settings → Pages
   - Source: "GitHub Actions"
   
2. **Подождите сборки** (5-10 минут)

3. **Сайт будет доступен:** https://mameria.github.io

## 🔧 Если что-то не работает:

1. **Проверьте GitHub Actions** во вкладке "Actions"
2. **Убедитесь, что все файлы загружены**
3. **Проверьте настройки Pages**