import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext();

const ORDERS_KEY = "raizes_orders";
const CURRENT_ORDER_KEY = "raizes_current_order";
const ORDER_COUNTER_KEY = "raizes_order_counter";

const orderStatuses = [
  "Pedido recebido",
  "Pagamento aprovado",
  "Em preparo",
  "Pronto para retirada",
  "Finalizado",
];

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);

  useEffect(() => {
    const savedOrders = localStorage.getItem(ORDERS_KEY);
    const savedCurrentOrder = localStorage.getItem(CURRENT_ORDER_KEY);

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    if (savedCurrentOrder) {
      setCurrentOrder(JSON.parse(savedCurrentOrder));
    }
  }, []);

  function generateOrderNumber() {
    const currentCounter = Number(
      localStorage.getItem(ORDER_COUNTER_KEY) || 1000
    );

    const nextCounter = currentCounter + 1;

    localStorage.setItem(ORDER_COUNTER_KEY, nextCounter);

    return `RN-${nextCounter}`;
  }

  function updateOrderStatus(orderId, newStatus) {
    setOrders((currentOrders) => {
      const updatedOrders = currentOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );

      localStorage.setItem(ORDERS_KEY, JSON.stringify(updatedOrders));

      return updatedOrders;
    });

    setCurrentOrder((current) => {
      if (!current || current.id !== orderId) {
        return current;
      }

      const updatedCurrentOrder = {
        ...current,
        status: newStatus,
      };

      localStorage.setItem(
        CURRENT_ORDER_KEY,
        JSON.stringify(updatedCurrentOrder)
      );

      return updatedCurrentOrder;
    });
  }

  function startOrderProgress(orderId) {
    orderStatuses.forEach((status, index) => {
      setTimeout(() => {
        updateOrderStatus(orderId, status);
      }, index * 5000);
    });
  }

  function createOrder(orderData) {
    const newOrder = {
      id: Date.now(),
      orderNumber: generateOrderNumber(),
      status: "Pedido recebido",
      createdAt: new Date().toLocaleString("pt-BR"),
      ...orderData,
    };

    const updatedOrders = [newOrder, ...orders];

    localStorage.setItem(ORDERS_KEY, JSON.stringify(updatedOrders));
    localStorage.setItem(CURRENT_ORDER_KEY, JSON.stringify(newOrder));

    setOrders(updatedOrders);
    setCurrentOrder(newOrder);

    startOrderProgress(newOrder.id);

    return newOrder;
  }

  function clearCurrentOrder() {
    localStorage.removeItem(CURRENT_ORDER_KEY);
    setCurrentOrder(null);
  }

  return (
    <OrderContext.Provider
      value={{
        orders,
        currentOrder,
        createOrder,
        clearCurrentOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}