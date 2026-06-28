import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Gift,
  Clock,
  ShieldCheck,
  Bell,
  LogOut,
  Home,
  BookOpen,
  ShoppingCart,
  Save,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/profile.css";
import { useStore } from "../context/StoreContext";
import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";

function ProfilePage() {
  const navigate = useNavigate();
  const { currentUser, logout, updateProfile } = useAuth();
  const { selectedStore } = useStore();
  const { favorites } = useFavorites();

  const user = currentUser || {
    name: "Usuário visitante",
    email: "visitante@raizes.com",
    phone: "Não informado",
    cpf: "Não informado",
    points: 0,
    acceptedMarketing: false,
  };

  const [isEditing, setIsEditing] = useState(false);

const [profileForm, setProfileForm] = useState({
  name: user.name,
  phone: user.phone,
  cpf: user.cpf,
  acceptedMarketing: user.acceptedMarketing,
});

function handleProfileChange(event) {
  const { name, value, type, checked } = event.target;

  setProfileForm((currentData) => ({
    ...currentData,
    [name]: type === "checkbox" ? checked : value,
  }));
}

function handleSaveProfile() {
  const result = updateProfile(profileForm);

  if (!result.success) {
    alert(result.message);
    return;
  }

  alert("Perfil atualizado com sucesso!");
  setIsEditing(false);
}

function handleCancelEdit() {
  setProfileForm({
    name: user.name,
    phone: user.phone,
    cpf: user.cpf,
    acceptedMarketing: user.acceptedMarketing,
  });

  setIsEditing(false);
}

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <main className="profile-page">
      <header className="profile-header">
        <button onClick={() => navigate("/home")}>
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1>Perfil</h1>
          <p>Gerencie sua conta, pedidos e preferências.</p>
        </div>
      </header>

      <section className="profile-layout">
        <aside className="profile-card">
          <div className="profile-avatar">
            <User size={38} />
          </div>

          <h2>{user.name}</h2>
          <p>{user.email}</p>

          <div className="loyalty-box">
            <Gift size={22} />
            <div>
              <strong>{user.points} pontos</strong>
              <span>Programa de fidelidade</span>
            </div>
          </div>

          {isEditing ? (
  <button className="edit-profile-button" onClick={handleSaveProfile}>
    <Save size={18} />
    Salvar alterações
  </button>
) : (
  <button
    className="edit-profile-button"
    onClick={() => setIsEditing(true)}
  >
    Editar perfil
  </button>
)}
        </aside>

        <section className="profile-content">
          <div className="profile-section">
            <h2>Informações pessoais</h2>

            <div className="info-grid">
  <div>
    <span>Nome</span>
    {isEditing ? (
      <input
        className="profile-input"
        name="name"
        value={profileForm.name}
        onChange={handleProfileChange}
      />
    ) : (
      <strong>{user.name}</strong>
    )}
  </div>

  <div>
    <span>E-mail</span>
    <strong>{user.email}</strong>
  </div>

  <div>
    <span>Telefone</span>
    {isEditing ? (
      <input
        className="profile-input"
        name="phone"
        value={profileForm.phone || ""}
        onChange={handleProfileChange}
      />
    ) : (
      <strong>{user.phone || "Não informado"}</strong>
    )}
  </div>

  <div>
    <span>CPF</span>
    {isEditing ? (
      <input
        className="profile-input"
        name="cpf"
        value={profileForm.cpf || ""}
        onChange={handleProfileChange}
      />
    ) : (
      <strong>{user.cpf || "Não informado"}</strong>
    )}
  </div>

  <div>
    <span>Unidade preferida</span>
    <strong>{selectedStore?.name || "Unidade não selecionada"}</strong>
  </div>

  <div>
    <span>Campanhas promocionais</span>

    {isEditing ? (
      <label className="profile-checkbox">
        <input
          type="checkbox"
          name="acceptedMarketing"
          checked={profileForm.acceptedMarketing}
          onChange={handleProfileChange}
        />
        Receber campanhas
      </label>
    ) : (
      <strong>
        {user.acceptedMarketing ? "Autorizadas" : "Não autorizadas"}
      </strong>
    )}
  </div>
</div>

{isEditing && (
  <button className="cancel-edit-button" onClick={handleCancelEdit}>
    <X size={18} />
    Cancelar edição
  </button>
)}
          </div>

          <div className="profile-section">
            <h2>Atalhos da conta</h2>

            <div className="profile-actions">
              <button onClick={() => navigate("/historico")}>
              <Clock size={20}/>
              Histórico de pedidos
              </button>

              <button>
                <Gift size={20} />
                Meus pontos e recompensas
              </button>

              <button>
                <Bell size={20} />
                Preferências de notificação
              </button>

              <button>
                <ShieldCheck size={20} />
                Privacidade e LGPD
              </button>
            </div>
          </div>

          <div className="profile-section">
            <h2>Atalhos da conta</h2>

          <div className="profile-actions">
            ...
          </div>
</div>

<div className="profile-section">
  <h2>Meus favoritos</h2>

  {favorites.length === 0 ? (
    <p className="empty-favorites">
      Nenhum produto favoritado ainda.
    </p>
  ) : (
    <div className="favorites-list">
      {favorites.slice(0, 4).map((product) => (
        <button
          key={product.id}
          className="favorite-profile-item"
          onClick={() => navigate(`/produto/${product.id}`)}
        >
          <div className="favorite-image-placeholder"></div>

          <div className="favorite-info">
            <strong>{product.name}</strong>

            <span>
              {product.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </div>
        </button>
      ))}
    </div>
  )}
</div>

<div className="profile-section lgpd-section">
  <h2>Privacidade e LGPD</h2>

  ...
</div>

          <div className="profile-section lgpd-section">
            <h2>Privacidade e LGPD</h2>

            <p>
              O usuário pode consultar, atualizar ou solicitar a exclusão dos
              seus dados pessoais, além de alterar consentimentos relacionados
              ao uso de informações para campanhas e benefícios.
            </p>

            <div className="lgpd-actions">
              <button>Gerenciar consentimentos</button>
              <button>Baixar meus dados</button>
              <button>Solicitar exclusão da conta</button>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={20} />
            Sair da conta
          </button>
        </section>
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

        <button className="active">
          <User size={20} />
          Perfil
        </button>
      </nav>
    </main>
  );
}

export default ProfilePage;