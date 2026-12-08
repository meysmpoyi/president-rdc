import { useState } from "react";
import {
  Activity, Banknote, Bell, BriefcaseBusiness, Building2, ChevronRight,
  CircleDollarSign, Flag, Globe2, Landmark, Menu, Shield, Users, X
} from "lucide-react";

type Decision = { title: string; description: string; effect: string };

const decisions: Decision[] = [
  { title: "Lancer un programme d'urgence pour les routes", description: "Réparer les axes prioritaires pour faciliter le transport des personnes et des marchandises.", effect: "Infrastructures +8 · Budget -5" },
  { title: "Renforcer les centres de santé", description: "Équiper les structures médicales et améliorer l'accès aux soins dans les provinces.", effect: "Santé +8 · Budget -4" },
  { title: "Soutenir les petits agriculteurs", description: "Financer les coopératives et améliorer l'approvisionnement des marchés locaux.", effect: "Agriculture +9 · Budget -3" },
];

const initialStats = [
  { label: "Popularité", value: 62, suffix: "%", icon: Users },
  { label: "Trésor public", value: 4.8, suffix: " Md $", icon: Banknote },
  { label: "Stabilité", value: 71, suffix: "%", icon: Shield },
  { label: "Emploi", value: 48, suffix: "%", icon: BriefcaseBusiness },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("Vue générale");
  const [selected, setSelected] = useState<Decision | null>(null);
  const [message, setMessage] = useState("Bienvenue, Monsieur le Président. Votre premier conseil des ministres vous attend.");
  const [budget, setBudget] = useState(4.8);
  const [turn, setTurn] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { label: "Vue générale", icon: Activity },
    { label: "Gouvernement", icon: Landmark },
    { label: "Économie", icon: CircleDollarSign },
    { label: "Population", icon: Users },
    { label: "Diplomatie", icon: Globe2 },
  ];

  function applyDecision() {
    if (!selected) return;
    const cost = selected.title.includes("routes") ? 0.5 : selected.title.includes("santé") ? 0.4 : 0.3;
    setBudget((current) => Math.max(0, Number((current - cost).toFixed(1))));
    setMessage(`Décision adoptée : « ${selected.title} ». Les ministères concernés doivent lancer l'exécution.`);
    setTurn((current) => current + 1);
    setSelected(null);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Flag size={22} /></div><div><strong>PRÉSIDENT <span>RDC</span></strong><small>SIMULATION NATIONALE</small></div><button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu"><X /></button></div>
        <div className="profile-card"><div className="avatar">PM</div><div><strong>Président de la RDC</strong><small>Mandat présidentiel · Année 1</small></div></div>
        <p className="nav-caption">INSTITUTIONS</p>
        <nav>{nav.map(({ label, icon: Icon }) => <button key={label} className={activeTab === label ? "nav-item active" : "nav-item"} onClick={() => { setActiveTab(label); setMenuOpen(false); }}><Icon size={18} /><span>{label}</span>{activeTab === label && <ChevronRight size={16} />}</button>)}</nav>
        <div className="sidebar-bottom"><div className="country-mini"><span>🇨🇩</span><div><strong>République démocratique du Congo</strong><small>Un pays · Un peuple · Une destinée</small></div></div><small className="version">VERSION DE DÉVELOPPEMENT 0.1</small></div>
      </aside>

      {menuOpen && <button className="backdrop" aria-label="Fermer le menu" onClick={() => setMenuOpen(false)} />}
      <main className="main-content">
        <header className="topbar"><button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu"><Menu /></button><div className="breadcrumb">RÉPUBLIQUE DÉMOCRATIQUE DU CONGO <ChevronRight size={14} /> <strong>{activeTab.toUpperCase()}</strong></div><div className="top-actions"><span className="date-pill">MANDAT · JOUR {turn}</span><button className="icon-button" aria-label="Notifications"><Bell size={18} /></button><div className="top-avatar">PM</div></div></header>

        <section className="welcome-row"><div><p className="eyebrow">PALAIS DE LA NATION · KINSHASA</p><h1>{activeTab === "Vue générale" ? "Bonjour, Monsieur le Président." : activeTab}</h1><p className="subtitle">{activeTab === "Vue générale" ? "La nation compte sur votre leadership. Voici la situation du pays." : "Consultez la situation nationale et prenez les décisions qui façonneront votre mandat."}</p></div><div className="flag-chip">🇨🇩 <span>RDC</span></div></section>

        <section className="hero-panel"><div className="hero-copy"><span className="live-dot">SIMULATION EN COURS</span><h2>Votre mandat.<br /><em>Votre responsabilité.</em></h2><p>Gouvernez 26 provinces, gérez les ressources nationales et construisez l'avenir de la République démocratique du Congo.</p><button className="primary-button" onClick={() => document.getElementById("decisions")?.scrollIntoView({ behavior: "smooth" })}>Tenir le conseil des ministres <ChevronRight size={17} /></button></div><div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="globe"><span>🇨🇩</span></div><div className="hero-label"><Landmark size={15} /> PALAIS PRÉSIDENTIEL</div></div></section>

        <section className="stats-grid">{initialStats.map(({ label, value, suffix, icon: Icon }) => <article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><Icon size={18} /></div><strong>{label === "Trésor public" ? budget : value}{suffix}</strong><div className="stat-track"><span style={{ width: `${label === "Trésor public" ? budget / 6 * 100 : value}%` }} /></div></article>)}</section>

        <section className="content-grid"><div className="panel situation-panel"><div className="panel-heading"><div><p className="eyebrow">ÉTAT DE LA NATION</p><h3>Situation nationale</h3></div><span className="status-tag">Stable</span></div><div className="country-visual"><div className="map-placeholder"><div className="map-shape">RDC</div><span className="map-pin pin-kin">● <b>Kinshasa</b></span><span className="map-pin pin-est">● <b>Est du pays</b></span><span className="map-pin pin-sud">● <b>Lubumbashi</b></span></div><div className="map-caption"><strong>26 provinces</strong><span>Un territoire à développer</span></div></div><div className="quick-facts"><div><span>Capitale</span><strong>Kinshasa</strong></div><div><span>Régime</span><strong>Présidentiel</strong></div><div><span>Mandat</span><strong>5 ans</strong></div></div></div>

        <div className="panel decision-panel" id="decisions"><div className="panel-heading"><div><p className="eyebrow">ACTION PRÉSIDENTIELLE</p><h3>Décisions prioritaires</h3></div><span className="turn-tag">Tour {turn}</span></div><p className="decision-intro">Choisissez une mesure à soumettre à votre gouvernement.</p><div className="decision-list">{decisions.map((decision, index) => <button key={decision.title} className={selected?.title === decision.title ? "decision-option chosen" : "decision-option"} onClick={() => setSelected(decision)}><span className="decision-number">0{index + 1}</span><span className="decision-text"><strong>{decision.title}</strong><small>{decision.description}</small><em>{decision.effect}</em></span><ChevronRight size={17} /></button>)}</div><button className="validate-button" disabled={!selected} onClick={applyDecision}>Valider la décision <ChevronRight size={17} /></button></div></section>

        <div className="notice-bar"><div className="notice-icon"><Bell size={17} /></div><p>{message}</p><button onClick={() => setMessage("Bienvenue, Monsieur le Président. Votre premier conseil des ministres vous attend.")}>Réinitialiser</button></div>
        <footer>PRÉSIDENT RDC <span>·</span> Une simulation fictive à vocation ludique et éducative.</footer>
      </main>
    </div>
  );
}