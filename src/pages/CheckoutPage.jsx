import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  QrCode,
  Banknote,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useOrders } from "../context/OrderContext";
import "../styles/checkout.css";

function CheckoutPage() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("pix");

  const { currentUser, addPoints } = useAuth();
  const { selectedStore } = useStore();
  const { createOrder } = useOrders();

  const {
    cartItems,
    subtotal,
    discount,
    total,
    clearCart,
  } = useCart();

  function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function getPaymentLabel(method) {
    const labels = {
      pix: "PIX",
      card: "Cartão",
      cash: "Dinheiro",
    };

  const pixPayload = `RAIZES_DO_NORDESTE_PIX_SIMULADO_TOTAL_${total.toFixed(2)}`;

    return labels[method] || "PIX";
  }

  const pixPayload = `RAIZES_DO_NORDESTE_PIX_SIMULADO_TOTAL_${total.toFixed(2)}`;
  
  function handleConfirmPayment() {
    if (cartItems.length === 0) {
      alert("Seu carrinho está vazio.");
      navigate("/cardapio");
      return;
    }

    createOrder({
      customer: currentUser?.name || "Cliente não identificado",
      customerEmail: currentUser?.email || "",
      store: selectedStore?.name || "Unidade não selecionada",
      storeAddress: selectedStore?.address || "",
      paymentMethod: getPaymentLabel(paymentMethod),
      items: cartItems,
      subtotal,
      discount,
      total,
    });

    const earnedPoints = Math.floor(total);

    if (currentUser?.id) {
      addPoints(currentUser.id, earnedPoints);
    }

    clearCart();
    navigate("/acompanhamento");
  }

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <button onClick={() => navigate("/carrinho")}>
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1>Pagamento</h1>
          <p>Escolha a forma de pagamento para concluir o pedido</p>
        </div>
      </header>

      <section className="checkout-layout">
        <div className="payment-area">
          <h2>Forma de pagamento</h2>

          <div className="payment-options">
            <button
              className={paymentMethod === "pix" ? "active" : ""}
              onClick={() => setPaymentMethod("pix")}
            >
              <QrCode size={22} />
              <div>
                <strong>PIX</strong>
                <span>Aprovação rápida</span>
              </div>
            </button>

            <button
              className={paymentMethod === "card" ? "active" : ""}
              onClick={() => setPaymentMethod("card")}
            >
              <CreditCard size={22} />
              <div>
                <strong>Cartão</strong>
                <span>Crédito ou débito</span>
              </div>
            </button>

            <button
              className={paymentMethod === "cash" ? "active" : ""}
              onClick={() => setPaymentMethod("cash")}
            >
              <Banknote size={22} />
              <div>
                <strong>Dinheiro</strong>
                <span>Pagamento na retirada</span>
              </div>
            </button>
          </div>

          {paymentMethod === "pix" && (
          <div className="payment-box">
            <h3>Pagamento via PIX</h3>

          <p>
          Após confirmar, o sistema enviará a solicitação ao serviço externo de
          pagamento e aguardará a confirmação.
          </p>

        <div className="pix-qr-box">
            <QRCodeSVG value={pixPayload} size={160} />
          </div>

          <p className="pix-simulated-text">
              QR Code simulado para fins de protótipo acadêmico.
          </p>
        </div>
        )}

          {paymentMethod === "card" && (
            <div className="payment-box">
              <h3>Dados do cartão</h3>

              <label>
                Número do cartão
                <input placeholder="0000 0000 0000 0000" />
              </label>

              <div className="card-row">
                <label>
                  Validade
                  <input placeholder="MM/AA" />
                </label>

                <label>
                  CVV
                  <input placeholder="000" />
                </label>
              </div>

              <label>
                Nome impresso no cartão
                <input placeholder="Nome completo" />
              </label>
            </div>
          )}

          {paymentMethod === "cash" && (
            <div className="payment-box">
              <h3>Pagamento na retirada</h3>
              <p>
                O pedido será registrado e a confirmação ocorrerá no balcão da
                unidade selecionada.
              </p>
            </div>
          )}

          <div className="security-warning">
            <ShieldCheck size={20} />
            <p>
              Os dados financeiros são processados por um serviço externo. O
              sistema da Raízes do Nordeste não armazena dados sensíveis de
              pagamento.
            </p>
          </div>
        </div>

        <aside className="checkout-summary">
          <h2>Resumo do pedido</h2>

          {cartItems.length === 0 ? (
            <p className="checkout-note">Nenhum item no carrinho.</p>
          ) : (
            cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <span>
                  {item.quantity}x {item.name}
                </span>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
              </div>
            ))
          )}

          <div className="summary-line">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>

          <div className="summary-line">
            <span>Desconto</span>
            <strong>- {formatCurrency(discount)}</strong>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <button className="confirm-payment" onClick={handleConfirmPayment}>
            <Lock size={18} />
            Confirmar pagamento
          </button>

          <p className="checkout-note">
            Ao confirmar, o pedido será enviado para processamento externo de
            pagamento.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default CheckoutPage;