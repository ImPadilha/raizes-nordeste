import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, User, Phone, IdCard } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/register.css";
import logo from "../assets/images/logo/logo.png";

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpf: "",
    password: "",
  });

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [acceptedMarketing, setAcceptedMarketing] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleRegister(event) {
    event.preventDefault();

    if (!acceptedTerms || !acceptedPrivacy) {
      alert(
        "Para criar a conta, aceite os Termos de Uso e a Política de Privacidade."
      );
      return;
    }

    const result = register({
      ...formData,
      acceptedMarketing,
    });

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert("Conta criada com sucesso! Faça login para continuar.");
    navigate("/login");
  }

  return (
    <main className="register-page">
      <section className="register-card">
        <button className="register-back" onClick={() => navigate("/login")}>
          <ArrowLeft size={20} />
        </button>

        <div className="register-logo">
          <img src={logo} alt="Raízes do Nordeste" />
        </div>

        <h1>Criar conta</h1>
        <p>
          Cadastre-se para realizar pedidos e participar do programa de
          fidelidade.
        </p>

        <form className="register-form" onSubmit={handleRegister}>
          <label>
            Nome completo
            <div className="input-group">
              <User size={18} />
              <input
                name="name"
                placeholder="Digite seu nome"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            E-mail
            <div className="input-group">
              <Mail size={18} />
              <input
                name="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            Telefone
            <div className="input-group">
              <Phone size={18} />
              <input
                name="phone"
                placeholder="(00) 00000-0000"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            CPF
            <div className="input-group">
              <IdCard size={18} />
              <input
                name="cpf"
                placeholder="000.000.000-00"
                value={formData.cpf}
                onChange={handleChange}
              />
            </div>
          </label>

          <label>
            Senha
            <div className="input-group">
              <Lock size={18} />
              <input
                name="password"
                type="password"
                placeholder="Crie uma senha"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <div className="consent-box">
            <label className="checkbox-line">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
              />
              <span>Li e aceito os Termos de Uso.</span>
            </label>

            <label className="checkbox-line">
              <input
                type="checkbox"
                checked={acceptedPrivacy}
                onChange={(event) => setAcceptedPrivacy(event.target.checked)}
              />
              <span>Li e aceito a Política de Privacidade.</span>
            </label>

            <label className="checkbox-line">
              <input
                type="checkbox"
                checked={acceptedMarketing}
                onChange={(event) => setAcceptedMarketing(event.target.checked)}
              />
              <span>
                Desejo receber promoções e campanhas personalizadas.
              </span>
            </label>
          </div>

          <button type="submit" className="register-button">
            Criar conta
          </button>
        </form>

        <p className="login-link">
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;