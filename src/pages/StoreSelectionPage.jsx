import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Search, Clock, Navigation } from "lucide-react";
import "../styles/storeSelection.css";
import { stores } from "../data/stores";
import { useStore } from "../context/StoreContext";
import logo from "../assets/images/logo/logo.png";


function StoreSelectionPage() {
  const navigate = useNavigate();
  const { selectStore } = useStore();

  function handleSelectStore(store) {
    selectStore(store);
    navigate("/home");
  }
  return (
    <main className="store-page">
      <section className="store-left">
        <button className="back-button" onClick={() => navigate("/login")}>
          <ArrowLeft size={20} />
        </button>

        <h1>Escolha sua unidade</h1>
        <p>
          Selecione a unidade da Rede Raízes do Nordeste para visualizar o
          cardápio e realizar seu pedido.
        </p>

        <div className="store-search">
          <Search size={18} />
          <input placeholder="Buscar unidade ou cidade" />
        </div>

        <button className="location-button">
          <Navigation size={18} />
          Usar minha localização atual
        </button>

        <div className="store-illustration">
          <div className="sun"></div>
          <div className="store-illustration">
          <img src={logo} alt="Raízes do Nordeste" />
        </div>
        </div>
      </section>

      <section className="store-list-section">
        <h2>Unidades disponíveis</h2>

        <div className="store-list">
  {stores.map((store) => (
    <article className="store-card" key={store.id}>
      <div className="store-card-image">
        <img src={store.image} alt={store.name} />
      </div>

      <div className="store-info">
        <h3>{store.name}</h3>
        <p>{store.address}</p>
        <p>{store.city}</p>

        <div className="store-meta">
          <span>
            <MapPin size={15} />
            {store.distance}
          </span>

          <span>
            <Clock size={15} />
            {store.hours}
          </span>
        </div>
      </div>

      <button onClick={() => handleSelectStore(store)}>
        Selecionar
      </button>
    </article>
  ))}
</div>

        <div className="store-help">
          <p>Não encontrou sua unidade?</p>
          <a href="#">Fale conosco</a>
        </div>
      </section>
    </main>
  );
}

export default StoreSelectionPage;