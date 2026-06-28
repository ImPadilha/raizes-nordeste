import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Clock,
  ChefHat,
  PackageCheck,
  MapPin,
  Home,
  BookOpen,
  ShoppingCart,
  User,
} from "lucide-react";
import { useOrders } from "../context/OrderContext";
import "../styles/orderTracking.css";

const baseSteps = [
  {
    id: 1,
    title: "Pedido recebido",
    description: "Seu pedido foi registrado no sistema.",
    icon: CheckCircle,
  },
  {
    id: 2,
    title: "Pagamento aprovado",
    description: "O pagamento foi confirmado pelo serviço externo.",
    icon: CheckCircle,
  },
  {
    id: 3,
    title: "Em preparo",
    description: "A cozinha iniciou o preparo dos itens.",
    icon: ChefHat,
  },
  {
    id: 4,
    title: "Pronto para retirada",
    description: "Seu pedido está pronto para retirada.",
    icon: PackageCheck,
  },
];

function OrderTrackingPage() {
  const navigate = useNavigate();
  const { currentOrder } = useOrders();

  const currentStatusIndex = baseSteps.findIndex(
  (step) => step.title === currentOrder?.status
);

const steps = baseSteps.map((step, index) => {
  if (index < currentStatusIndex) {
    return { ...step, status: "done" };
  }

  if (index === currentStatusIndex) {
    return { ...step, status: "current" };
  }

  return { ...step, status: "pending" };
});

  if (!currentOrder) {
    return (
      <main className="tracking-page">
        <section className="tracking-card">
          <h2>Nenhum pedido em andamento</h2>
          <p>Realize um pedido para acompanhar seu status.</p>

          <button className="empty-order-button" onClick={() => navigate("/cardapio")}>
            Ver cardápio
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="tracking-page">
      <header className="tracking-header">
        <div>
          <span>Pedido {currentOrder.orderNumber}</span>
          <h1>Acompanhe seu pedido</h1>
          <p>Atualizações em tempo real sobre o preparo.</p>
        </div>

        <button onClick={() => navigate("/home")}>Novo pedido</button>
      </header>

      <section className="tracking-layout">
        <div className="tracking-card">
          <h2>Status do pedido</h2>

          <div className="tracking-timeline">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className={`tracking-step ${step.status}`} key={step.id}>
                  <div className="step-icon">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="pickup-card">
          <h2>Retirada</h2>

          <div className="pickup-info">
            <MapPin size={20} />
            <div>
              <strong>{currentOrder.store}</strong>
              <p>{currentOrder.storeAddress || "Endereço não informado"}</p>
            </div>
          </div>

          <div className="pickup-code">
            <span>Código de retirada</span>
            <strong>{currentOrder.orderNumber}</strong>
          </div>

          <div className="estimated-time">
            <Clock size={20} />
            <div>
              <strong>Tempo estimado</strong>
              <p>15 a 20 minutos</p>
            </div>
          </div>

          <div className="order-details-box">
            <strong>Resumo</strong>
            <p>{currentOrder.items.length} item(ns)</p>
            <p>Pagamento: {currentOrder.paymentMethod}</p>
            <p>
              Total:{" "}
              {currentOrder.total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>
          </div>

          <button onClick={() => navigate("/home")}>Voltar para início</button>
        </aside>
      </section>

      <nav className="bottom-nav">
        <button onClick={() => navigate("/home")}>
          <Home size={20} />
          Início
        </button>

        <button onClick={() => navigate("/cardapio")}>
          <BookOpen size={20} />
          Cardápio
        </button>

        <button onClick={() => navigate("/carrinho")}>
          <ShoppingCart size={20} />
          Carrinho
        </button>

        <button onClick={() => navigate("/perfil")}>
          <User size={20} />
          Perfil
        </button>
      </nav>
    </main>
  );
}

export default OrderTrackingPage;