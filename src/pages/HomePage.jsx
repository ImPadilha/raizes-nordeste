import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Bell,
  Home,
  BookOpen,
  ShoppingCart,
  User,
} from "lucide-react";
import { products } from "../data/products";
import "../styles/home.css";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { categories } from "../data/categories";
import logo from "../assets/images/logo/logo.png";
import bannerHome from "../assets/images/banner/banner-home.png";

function HomePage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { selectedStore } = useStore();

  const firstName =
  currentUser?.name?.split(" ")[0] || "Visitante";
  const [searchTerm, setSearchTerm] = useState("");

  const featuredProducts = products.slice(0, 3);

  function handleSearchSubmit(event) {
    event.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/cardapio?busca=${encodeURIComponent(searchTerm.trim())}`);
    }
  }

  return (
    <main className="home-page">
      <header className="home-header">
        <div>
          <span>Olá, {firstName}</span>
          <h1>O que vai pedir hoje?</h1>

          <p className="selected-store">
            <MapPin size={16} />
            {selectedStore?.name || "Unidade não selecionada"}
          </p>
        </div>

        <button className="notification-button">
          <Bell size={20} />
        </button>
      </header>

      <form className="home-search" onSubmit={handleSearchSubmit}>
        <Search size={18} />
        <input
          placeholder="Buscar tapioca, cuscuz, café..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </form>

      <section className="promo-banner">
  <div className="promo-content">
    <span>PROMOÇÃO DO DIA</span>

    <h2>Combo Café Nordestino</h2>

    <p>Cuscuz + café coado + bolo regional</p>

    <button onClick={() => navigate("/cardapio")}>
      Ver cardápio
    </button>
  </div>

  <div className="promo-image">
    <img src={bannerHome} alt="Combo Café Nordestino" />
  </div>
</section>

      <section className="home-section">
        <div className="section-title">
          <h2>Categorias</h2>
          <button onClick={() => navigate("/cardapio")}>Ver tudo</button>
        </div>

        <div className="category-list">
      {categories.map((category) => (
      <button className="category-card" key={category.id} onClick={() => navigate(`/cardapio?categoria=${category.name}`)}>
      <img src={category.image} alt={category.name} />
      <span>{category.name}</span>
    </button>
  ))}
</div>
      </section>

      <section className="home-section">
        <div className="section-title">
          <h2>Mais pedidos</h2>
          <button onClick={() => navigate("/cardapio")}>Ver tudo</button>
        </div>

        <div className="product-list">
          {featuredProducts.map((product) => (
            <article
              className="product-card"
              key={product.id}
              onClick={() => navigate(`/produto/${product.id}`)}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong>
                  {product.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <nav className="bottom-nav">
        <button className="active">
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

export default HomePage;