import React from "react";
import { Link } from "react-router-dom";

const MenuSuperior = () => {
  return (
    <nav className="navbar navbar-expand-sm navbar-dark bg-primary sticky-top">
      <div className="container">
        {/* Marca / Título */}
        <Link to="/" className="navbar-brand fw-semibold">
          Controle Pessoal de Livros
        </Link>

        {/* Botão Hamburguer (visível em telas pequenas) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Alternar navegação"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Itens do menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Inclusão
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/manu" className="nav-link">
                Manutenção
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/resumo" className="nav-link">
                Resumo
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default MenuSuperior;
