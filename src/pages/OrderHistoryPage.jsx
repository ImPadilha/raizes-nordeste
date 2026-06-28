import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  Clock,
  CreditCard,
} from "lucide-react";
import { useOrders } from "../context/OrderContext";
import "../styles/orderHistory.css";

function OrderHistoryPage() {
  const navigate = useNavigate();
  const { orders } = useOrders();

  function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <main className="history-page">
      <header className="history-header">
        <button onClick={() => navigate("/perfil")}>
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1>Histórico de Pedidos</h1>
          <p>{orders.length} pedido(s) realizado(s)</p>
        </div>
      </header>

      {orders.length === 0 ? (
        <section className="history-empty">
          <Package size={60} />

          <h2>Nenhum pedido encontrado</h2>

          <p>
            Quando você realizar pedidos, eles aparecerão aqui.
          </p>

          <button onClick={() => navigate("/cardapio")}>
            Fazer meu primeiro pedido
          </button>
        </section>
      ) : (
        <section className="history-list">
          {orders.map((order) => (
            <article className="history-card" key={order.id}>
              <div className="history-top">
                <div>
                  <h2>{order.orderNumber}</h2>
                  <span>{order.status}</span>
                </div>

                <strong>
                  {formatCurrency(order.total)}
                </strong>
              </div>

              <div className="history-info">
                <p>
                  <Package size={16} />
                  {order.items.length} item(ns)
                </p>

                <p>
                  <CreditCard size={16} />
                  {order.paymentMethod}
                </p>

                <p>
                  <Clock size={16} />
                  {order.createdAt}
                </p>
              </div>

              <button
                className="details-button"
                onClick={() =>
                  navigate(`/pedido/${order.id}`)
                }
              >
                Ver detalhes
              </button>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default OrderHistoryPage;