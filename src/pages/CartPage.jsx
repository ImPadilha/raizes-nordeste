import { useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2, Tag } from "lucide-react";
import { useCart } from "../context/CartContext";
import "../styles/cart.css";

function CartPage() {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    subtotal,
    discount,
    total,
  } = useCart();

  function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <main className="cart-page">
      <header className="cart-header">
        <button onClick={() => navigate("/cardapio")}>
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1>Carrinho</h1>
          <p>Revise seu pedido antes de finalizar</p>
        </div>
      </header>

      <section className="cart-layout">
        <div className="cart-items">
          <h2>Itens do pedido</h2>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h3>Seu carrinho está vazio</h3>
              <p>Adicione produtos do cardápio para continuar.</p>
              <button onClick={() => navigate("/cardapio")}>
                Ver cardápio
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
  <article className="cart-item" key={item.id}>
    <div className="cart-item-image">
      {item.image ? (
        <img src={item.image} alt={item.name} />
      ) : (
        <div className="cart-item-placeholder">RN</div>
      )}
    </div>

    <div className="cart-item-info">
      <h3>{item.name}</h3>
      <p>{item.observation}</p>

      <strong>{formatCurrency(item.price)}</strong>
    </div>

    <div className="cart-actions">
      <button onClick={() => decreaseQuantity(item.id)}>
        <Minus size={15} />
      </button>

      <span>{item.quantity}</span>

      <button onClick={() => increaseQuantity(item.id)}>
        <Plus size={15} />
      </button>
    </div>

    <button
      className="remove-item"
      onClick={() => removeFromCart(item.id)}
    >
      <Trash2 size={18} />
    </button>
  </article>
))
          )}
        </div>

        <aside className="cart-summary">
          <h2>Resumo</h2>

          <div className="coupon-box">
            <Tag size={18} />
            <input placeholder="Código promocional" />
            <button>Aplicar</button>
          </div>

          <div className="summary-line">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>

          <div className="summary-line">
            <span>Desconto</span>
            <strong>- {formatCurrency(discount)}</strong>
          </div>

          <div className="summary-line">
            <span>Taxa de serviço</span>
            <strong>{formatCurrency(0)}</strong>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <button
            className="checkout-button"
            onClick={() => navigate("/pagamento")}
            disabled={cartItems.length === 0}
          >
            Finalizar pedido
          </button>

          <button
            className="continue-button"
            onClick={() => navigate("/cardapio")}
          >
            Continuar comprando
          </button>

          <p className="cart-note">
            O pedido será enviado para a cozinha somente após a confirmação do
            pagamento.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default CartPage;