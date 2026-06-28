import { Routes, Route } from "react-router-dom";
import SplashPage from "./pages/SplashPage";
import LoginPage from "./pages/LoginPage";
import StoreSelectionPage from "./pages/StoreSelectionPage";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unidades" element={<StoreSelectionPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/cardapio" element={<MenuPage />} />
      <Route path="/produto/:id" element={<ProductPage />} />
      <Route path="/carrinho" element={<CartPage />} />
      <Route path="/pagamento" element={<CheckoutPage />} />
      <Route path="/acompanhamento" element={<OrderTrackingPage />} />
      <Route path="/perfil" element={<ProfilePage />} />
      <Route path="/cadastro" element={<RegisterPage />} />
      <Route path="/historico" element={<OrderHistoryPage />} />
    </Routes>
  );
}

export default App;