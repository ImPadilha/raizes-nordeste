import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/splash.css";
import logo from "../assets/images/logo/logo.png";

function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="splash-page">
      <section className="splash-card">
        <div className="splash-logo">
          <img src={logo} alt="Raízes do Nordeste" />
        </div>

        <h1>Raízes do Nordeste</h1>

        <p>Tradição, sabor e tecnologia em uma única experiência.</p>

        <div className="loading-bar">
          <span></span>
        </div>

        <small>Carregando...</small>
      </section>
    </main>
  );
}

export default SplashPage;