import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Link, NavLink, Route, BrowserRouter as Router, Routes, useNavigate } from "react-router-dom";
import { CalendarDays, CreditCard, Home, LogIn, Newspaper, Package, Shield, ShoppingBag, Ticket, UserPlus } from "lucide-react";
import axios from "axios";
import "./styles.css";

const api = axios.create({
  baseURL: "http://localhost:8080/api"
});

const noticias = [
  {
    id: 1,
    titulo: "Treino aberto movimenta a Fiel",
    resumo: "Torcedores acompanham a preparacao do elenco e participam de acoes no estadio.",
    data: "28/05/2026"
  },
  {
    id: 2,
    titulo: "Nova camisa oficial chega a loja",
    resumo: "O uniforme principal da temporada ja esta disponivel para compra ficticia.",
    data: "27/05/2026"
  }
];

const produtos = [
  { id: 1, nome: "Camisa Oficial 2026", preco: 299.9, categoria: "Uniforme" },
  { id: 2, nome: "Cachecol da Fiel", preco: 79.9, categoria: "Acessorio" },
  { id: 3, nome: "Bone Preto e Branco", preco: 89.9, categoria: "Acessorio" }
];

const jogos = [
  { id: 1, adversario: "Corinthians x Santos", data: "10/06/2026", setor: "Leste", preco: 80 },
  { id: 2, adversario: "Corinthians x Palmeiras", data: "18/06/2026", setor: "Norte", preco: 120 }
];

function Header() {
  const itens = [
    { to: "/", label: "Home", icon: Home },
    { to: "/noticias", label: "Noticias", icon: Newspaper },
    { to: "/loja", label: "Loja", icon: ShoppingBag },
    { to: "/ingressos", label: "Ingressos", icon: Ticket },
    { to: "/perfil", label: "Perfil", icon: CreditCard }
  ];

  return (
    <header className="topbar">
      <Link to="/" className="brand" aria-label="Fiel Torcedor Hub">
        <span className="crest">SCCP</span>
        <strong>Fiel Torcedor Hub</strong>
      </Link>
      <nav>
        {itens.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function HomePage() {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">Sistema oficial ficticio da torcida</p>
          <h1>Fiel Torcedor Hub</h1>
          <p>
            Um ambiente completo para cadastro de torcedores, noticias, loja,
            ingressos e carteirinha digital.
          </p>
          <div className="actions">
            <Link className="button primary" to="/cadastro">
              <UserPlus size={18} />
              Criar cadastro
            </Link>
            <Link className="button" to="/login">
              <LogIn size={18} />
              Entrar
            </Link>
          </div>
        </div>
        <div className="match-panel">
          <span>Proximo jogo</span>
          <strong>Corinthians x Santos</strong>
          <small>Neo Quimica Arena - 10/06/2026</small>
        </div>
      </section>
      <section className="stats-grid">
        <article>
          <Shield />
          <strong>Carteirinha digital</strong>
          <span>Acesso rapido ao perfil do torcedor.</span>
        </article>
        <article>
          <Package />
          <strong>Loja integrada</strong>
          <span>Produtos oficiais em fluxo de compra ficticio.</span>
        </article>
        <article>
          <CalendarDays />
          <strong>Ingressos</strong>
          <span>Reserva simulada para partidas cadastradas.</span>
        </article>
      </section>
    </main>
  );
}

function AuthPage({ tipo }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });

  async function enviar(event) {
    event.preventDefault();
    try {
      if (tipo === "cadastro") {
        await api.post("/usuarios", form);
      }
    } catch {
      localStorage.setItem("torcedor", JSON.stringify(form));
    }
    navigate("/perfil");
  }

  return (
    <main className="narrow">
      <h1>{tipo === "cadastro" ? "Cadastro" : "Login"}</h1>
      <form className="form" onSubmit={enviar}>
        {tipo === "cadastro" && (
          <label>
            Nome
            <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label>
          Senha
          <input type="password" value={form.senha} onChange={(e) => setForm({ ...form, senha: e.target.value })} required />
        </label>
        <button className="button primary" type="submit">
          {tipo === "cadastro" ? "Cadastrar" : "Entrar"}
        </button>
      </form>
    </main>
  );
}

function NoticiasPage() {
  return (
    <main>
      <PageTitle titulo="Noticias" subtitulo="Atualizacoes ficticias para demonstracao do TCC." />
      <div className="content-grid">
        {noticias.map((item) => (
          <article className="card" key={item.id}>
            <span>{item.data}</span>
            <h2>{item.titulo}</h2>
            <p>{item.resumo}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

function LojaPage() {
  const total = useMemo(() => produtos.reduce((soma, produto) => soma + produto.preco, 0), []);

  return (
    <main>
      <PageTitle titulo="Loja" subtitulo="Produtos oficiais cadastrados para venda ficticia." />
      <div className="content-grid">
        {produtos.map((produto) => (
          <article className="card product" key={produto.id}>
            <span>{produto.categoria}</span>
            <h2>{produto.nome}</h2>
            <strong>{produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</strong>
            <button className="button primary" type="button">Adicionar</button>
          </article>
        ))}
      </div>
      <p className="total">Valor total dos produtos exibidos: {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
    </main>
  );
}

function IngressosPage() {
  return (
    <main>
      <PageTitle titulo="Ingressos" subtitulo="Reservas ficticias para jogos cadastrados." />
      <div className="table">
        {jogos.map((jogo) => (
          <div className="row" key={jogo.id}>
            <strong>{jogo.adversario}</strong>
            <span>{jogo.data}</span>
            <span>Setor {jogo.setor}</span>
            <button className="button" type="button">
              {jogo.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

function PerfilPage() {
  const torcedor = JSON.parse(localStorage.getItem("torcedor") || "{}");
  const nome = torcedor.nome || "Torcedor Corinthiano";

  return (
    <main>
      <PageTitle titulo="Perfil do torcedor" subtitulo="Carteirinha digital e dados principais." />
      <section className="member-card">
        <span>Fiel Torcedor</span>
        <h2>{nome}</h2>
        <p>{torcedor.email || "torcedor@email.com"}</p>
        <strong>ID SCCP-2026-001</strong>
      </section>
    </main>
  );
}

function PageTitle({ titulo, subtitulo }) {
  return (
    <section className="page-title">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
    </section>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage tipo="login" />} />
        <Route path="/cadastro" element={<AuthPage tipo="cadastro" />} />
        <Route path="/noticias" element={<NoticiasPage />} />
        <Route path="/loja" element={<LojaPage />} />
        <Route path="/ingressos" element={<IngressosPage />} />
        <Route path="/perfil" element={<PerfilPage />} />
      </Routes>
    </Router>
  );
}

createRoot(document.getElementById("root")).render(<App />);

