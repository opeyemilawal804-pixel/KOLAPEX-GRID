
import { useState } from "react";
import {
  LayoutDashboard, Zap, BriefcaseBusiness, Users,
  BrainCircuit, Bell, Search, Settings, Menu,
  ArrowUpRight, Activity, ShieldCheck, Globe,
  ChevronRight, CircleUserRound
} from "lucide-react";
import "./App.css";

const sections = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Grid Energy", icon: Zap },
  { name: "Grid Business", icon: BriefcaseBusiness },
  { name: "Grid Connect", icon: Users },
  { name: "Grid Smart", icon: BrainCircuit },
];

const details = {
  "Overview": {
    title: "Your Digital Ecosystem",
    description: "Manage your connected world from one intelligent platform."
  },
  "Grid Energy": {
    title: "Energy Management",
    description: "Explore electricity and smart energy management."
  },
  "Grid Business": {
    title: "Business Management",
    description: "Connect and manage your business activities."
  },
  "Grid Connect": {
    title: "Connect With People",
    description: "Discover communities and build professional connections."
  },
  "Grid Smart": {
    title: "Smart Technology",
    description: "Explore AI-powered tools and digital services."
  }
};

function App() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const current = details[active];

  const modules = [
    {
      name: "GRID ENERGY",
      description: "Electricity and energy management.",
      icon: Zap,
      color: "blue",
      status: "Explore division"
    },
    {
      name: "GRID BUSINESS",
      description: "Business tools and company services.",
      icon: BriefcaseBusiness,
      color: "purple",
      status: "Explore division"
    },
    {
      name: "GRID CONNECT",
      description: "People, communities and networking.",
      icon: Users,
      color: "green",
      status: "Explore division"
    },
    {
      name: "GRID SMART",
      description: "AI tools and smart digital services.",
      icon: BrainCircuit,
      color: "orange",
      status: "Explore division"
    }
  ];

  const visibleModules = modules.filter(module =>
    module.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">K</div>
          <div>
            <h2>KOLAPEX</h2>
            <span>GRID PLATFORM</span>
          </div>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {sections.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {active === item.name && <ChevronRight size={16} />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => alert("Settings coming soon!")}>
            <Settings size={19} />
            <span>Settings</span>
          </button>
          <div className="profile">
            <div className="avatar">K</div>
            <div>
              <strong>GRID USER</strong>
              <span>Personal account</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu />
          </button>

          <div className="breadcrumb">KOLAPEX / <span>{active.toUpperCase()}</span></div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                placeholder="Search divisions..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button className="icon-button" title="Notifications" onClick={() => alert("No new notifications.")}>
              <Bell size={19} />
              <i />
            </button>
            <CircleUserRound size={28} className="user-icon" />
          </div>
        </header>

        <section className="welcome">
          <div>
            <span className="eyebrow"><Activity size={15} /> YOUR CONNECTED ECOSYSTEM</span>
            <h1>{current.title}</h1>
            <p>{current.description}</p>
          </div>
          <div className="welcome-mark">K<span>.</span></div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon blue"><Globe /></div>
            <span>PLATFORM STATUS</span>
            <h2>Ready</h2>
            <small>Dashboard is running locally</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple"><Activity /></div>
            <span>DIVISIONS</span>
            <h2>04</h2>
            <small>Four connected service areas</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><ShieldCheck /></div>
            <span>PLATFORM ACCESS</span>
            <h2>Personal</h2>
            <small>Demo account experience</small>
          </div>
        </section>

        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE THE PLATFORM</span>
            <h2>Our Digital Divisions</h2>
          </div>
          <span className="division-count">04 DIVISIONS</span>
        </div>

        <section className="module-grid">
          {visibleModules.map(module => {
            const Icon = module.icon;
            const sectionName = module.name
              .replace("GRID ", "Grid ")
              .replace("GRID", "Overview");

            return (
              <article className="module-card" key={module.name}>
                <div className={`module-icon ${module.color}`}>
                  <Icon size={25} />
                </div>
                <span className="module-tag">KOLAPEX ECOSYSTEM</span>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
                <button onClick={() => setActive(sectionName)}>
                  {module.status} <ArrowUpRight size={16} />
                </button>
              </article>
            );
          })}
          {visibleModules.length === 0 && (
            <p className="empty">No matching divisions found.</p>
          )}
        </section>

        <footer>
          <span>© 2026 KOLAPEX GRID</span>
          <span>ONE PLATFORM. MULTIPLE POSSIBILITIES.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;