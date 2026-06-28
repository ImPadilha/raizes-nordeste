import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";
import logo from "../assets/images/logo/logo.png";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    const result = login(email, password);

    if (!result.success) {
      alert(result.message);
      return;
    }

    navigate("/unidades");
  }

  return (
    <main className="login-page">
      <section className="login-illustration">
        <div className="login-logo">
        <img src={logo} alt="Raízes do Nordeste" />
        </div>
        <h1>Raízes do Nordeste</h1>
        <p>Sabores que conectam</p>
      </section>

      <section className="login-card">
        <div className="logo">
          <img src={logo} alt="Raízes do Nordeste" />
        </div>

        <h2>Bem-vindo de volta!</h2>
        <p>Faça login para continuar</p>

        <form onSubmit={handleLogin} className="login-form">
          <label>
            E-mail
            <div className="input-group">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </label>

          <label>
            Senha
            <div className="input-group">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Digite sua senha"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <Eye size={18} />
            </div>
          </label>

          <Link className="forgot-password" to="#">
            Esqueci minha senha
          </Link>

          <button type="submit" className="primary-button">
            Entrar
          </button>
        </form>

        <div className="login-divider">
          <span></span>
          <p>ou continue com</p>
          <span></span>
        </div>

        <div className="social-buttons">
          <button type="button">Google</button>
          <button type="button">Apple</button>
        </div>

        <p className="create-account">
          Ainda não tem uma conta? <Link to="/cadastro">Criar conta</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;