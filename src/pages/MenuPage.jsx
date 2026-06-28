import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  Home,
  BookOpen,
  ShoppingCart,
  User,
  Heart,
} from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import "../styles/menu.css";
import { useStore } from "../context/StoreContext";
import { useFavorites } from "../context/FavoritesContext";

const categories = ["Todos", "Tapiocas", "Cuscuz", "Cafés", "Bolos", "Sucos"];

function MenuPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("busca") || "";
  const initialCategory = searchParams.get("categoria") || "Todos";
  const { addToCart } = useCart();
  const { selectedStore } = useStore();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;

      const search = searchTerm.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  function handleAddProduct(event, product) {
    event.stopPropagation();
    addToCart(product, 1);
  }

  return (
    <main className="menu-page">
      <header className="menu-header">
        <button onClick={() => navigate("/home")} className="menu-icon-button">
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1>Cardápio</h1>
          <p>{selectedStore?.name || "Unidade não selecionada"}</p>
        </div>

        <button className="menu-icon-button">
          <SlidersHorizontal size={20} />
        </button>
      </header>

      <section className="menu-search">
        <Search size={18} />
        <input
          placeholder="Buscar produto no cardápio"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </section>

      <section className="menu-categories">
        {categories.map((category) => (
          <button
            className={selectedCategory === category ? "active" : ""}
            key={category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      <section className="menu-content">
        <div className="menu-title">
          <h2>Produtos disponíveis</h2>
          <span>{filteredProducts.length} itens</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-menu">
            <h3>Nenhum produto encontrado</h3>
            <p>Tente buscar por outro nome ou categoria.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("Todos");
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredProducts.map((product) => (
              <article
                className="menu-product-card"
                key={product.id}
                onClick={() => navigate(`/produto/${product.id}`)}
              >
                <div className="menu-product-image">
                    <img src={product.image} alt={product.name} />
                </div>
                <button className={`menu-favorite-button ${
                  isFavorite(product.id) ? "active" : ""
                 }`}
                onClick={(event) => {
                  event.stopPropagation();
                  toggleFavorite(product);
                }}
                >
                  <Heart size={18} />
                </button>
                <div className="menu-product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="menu-product-footer">
                    <strong>
                      {product.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </strong>

                    <button onClick={(event) => handleAddProduct(event, product)}>
                      Adicionar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <nav className="bottom-nav">
        <button onClick={() => navigate("/home")}>
          <Home size={20} />
          Início
        </button>

        <button className="active">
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

export default MenuPage;