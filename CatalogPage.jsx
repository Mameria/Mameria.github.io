import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CatalogPage.css'
import { getAllCakes } from '../../data/cakesData'

const CatalogPage = () => {
  const allCakes = getAllCakes()

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  const categories = [
    { id: 'all', name: 'Все торты' },
    { id: 'fruit', name: 'Фруктовые' },
    { id: 'chocolate', name: 'Шоколадные' },
    { id: 'classic', name: 'Классические' }
  ]

  const filteredCakes = allCakes
    .filter(cake => selectedCategory === 'all' || cake.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return 0
    })

  return (
    <div className="catalog-page">
      <div className="container">
        <div className="catalog-header">
          <h1 className="page-title">Каталог тортов</h1>
          <p className="page-subtitle">
            Выберите идеальный торт для вашего праздника
          </p>
        </div>

        <div className="catalog-filters">
          <div className="filter-group">
            <label>Категория:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Сортировка:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="name">По названию</option>
              <option value="price">По цене</option>
            </select>
          </div>
        </div>

        <div className="cakes-grid">
          {filteredCakes.map(cake => (
            <div key={cake.id} className="cake-card">
              <div className="cake-image">
                <span className="cake-emoji">{cake.image}</span>
              </div>
              <div className="cake-info">
                <h3 className="cake-name">{cake.name}</h3>
                <p className="cake-description">{cake.description}</p>
                <div className="cake-footer">
                  <span className="cake-price">от {cake.price} ₽</span>
                  <Link to={`/cake/${cake.id}`} className="btn btn-primary btn-small">
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCakes.length === 0 && (
          <div className="no-results">
            <p>Торты в выбранной категории не найдены</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CatalogPage