import { useParams } from 'react-router-dom'
import './CakeDetailPage.css'
import OrderForm from './OrderForm'
import { getCakeById } from '../../data/cakesData'

const CakeDetailPage = () => {
  const { id } = useParams()
  const cake = getCakeById(id)

  // Если торт не найден
  if (!cake) {
    return (
      <div className="cake-detail-page">
        <div className="container">
          <div className="not-found">
            <h1>Торт не найден</h1>
            <p>К сожалению, торт с таким ID не существует.</p>
            <a href="/catalog" className="btn btn-primary">
              Вернуться в каталог
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cake-detail-page">
      <div className="container">
        <div className="cake-detail">
          <div className="cake-image-large">
            <span className="cake-emoji-large">{cake.image}</span>
          </div>
          
          <div className="cake-details">
            <h1 className="cake-title">{cake.name}</h1>
            <p className="cake-description-full">{cake.description}</p>
            
            <div className="cake-specs">
              <div className="spec">
                <strong>Вес:</strong> {cake.weight}
              </div>
              <div className="spec">
                <strong>Время приготовления:</strong> {cake.prepTime}
              </div>
            </div>

            <div className="ingredients">
              <h3>Состав:</h3>
              <ul>
                {cake.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <div className="order-section">
              <div className="price-large">от {cake.price} ₽</div>
              <OrderForm cake={cake} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CakeDetailPage