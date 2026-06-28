import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingCart, Heart } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import "../styles/product.css";
import { useFavorites } from "../context/FavoritesContext";

function ProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState("");

  const product =
    products.find((item) => item.id === Number(id)) || products[0];
  const { toggleFavorite, isFavorite } = useFavorites();

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  function handleAddToCart() {
    addToCart(product, quantity, observation);
    navigate("/carrinho");
  }

  return (
    <main className="product-page">
      <button
        className="product-back-button"
        onClick={() => navigate("/cardapio")}
      >
        <ArrowLeft size={20} />
      </button>

      <section className="product-layout">
        <div className="product-photo">
            <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details">
          <span className="product-category">{product.category}</span>

          <button
            className={`favorite-product-button ${
            isFavorite(product.id) ? "active" : ""
          }`}
          onClick={() => toggleFavorite(product)}
        >
          <Heart size={20} />
          {isFavorite(product.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        </button>

          <h1>{product.name}</h1>

          <p className="product-description">
            {product.fullDescription || product.description}
          </p>

          <strong className="product-price">
            {product.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </strong>

          <div className="product-section">
            <h2>Ingredientes</h2>

            <div className="ingredients-list">
              {product.ingredients.map((ingredient) => (
                <span key={ingredient}>{ingredient}</span>
              ))}
            </div>
          </div>

          <div className="product-section">
            <h2>Observações</h2>

            <textarea
              placeholder="Ex: retirar cebola, ponto do queijo, embalagem separada..."
              value={observation}
              onChange={(event) => setObservation(event.target.value)}
            />
          </div>

          <div className="quantity-row">
            <span>Quantidade</span>

            <div className="quantity-control">
              <button onClick={decreaseQuantity}>
                <Minus size={16} />
              </button>

              <strong>{quantity}</strong>

              <button onClick={increaseQuantity}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          <button className="add-cart-button" onClick={handleAddToCart}>
            <ShoppingCart size={20} />
            Adicionar ao carrinho
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductPage;