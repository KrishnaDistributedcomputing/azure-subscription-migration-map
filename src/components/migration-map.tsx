"use client";

import {
  Activity,
  ArrowRight,
  Boxes,
  Check,
  ChevronDown,
  CircleDot,
  Cloud,
  Code2,
  Database,
  FileCheck2,
  Filter,
  Gauge,
  HardDrive,
  KeyRound,
  Layers3,
  Network,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import { useMemo, useState } from "react";

type MigrationStatus = "Ready" | "Review" | "Blocked";
type CategoryId = "identity" | "network" | "compute" | "data" | "platform" | "operations";

type MigrationComponent = {
  name: string;
  detail: string;
  destination: string;
  status: MigrationStatus;
};

type MigrationCategory = {
  id: CategoryId;
  title: string;
  subtitle: string;
  icon: typeof KeyRound;
  phase: number;
  items: MigrationComponent[];
};

const categories: MigrationCategory[] = [
  {
    id: "identity",
    title: "Identity & governance",
    subtitle: "Access, policy and ownership",
    icon: KeyRound,
    phase: 1,
    items: [
      { name: "Microsoft Entra ID", detail: "Tenant and directory alignment", destination: "Retain tenant", status: "Ready" },
      { name: "RBAC assignments", detail: "Users, groups and managed identities", destination: "Re-create from matrix", status: "Review" },
      { name: "Azure Policy", detail: "Definitions, initiatives and exemptions", destination: "Apply destination baseline", status: "Ready" },
      { name: "Resource locks", detail: "Delete and read-only protection", destination: "Re-create after move", status: "Ready" },
      { name: "Tags & naming", detail: "Ownership, cost center and environment", destination: "Normalize on arrival", status: "Review" }
    ]
  },
  {
    id: "network",
    title: "Network foundation",
    subtitle: "Connectivity before workloads",
    icon: Network,
    phase: 2,
    items: [
      { name: "Virtual networks", detail: "Address spaces, subnets and peering", destination: "Move or re-create", status: "Review" },
      { name: "NSGs & route tables", detail: "Rules, associations and UDRs", destination: "Move with network", status: "Ready" },
      { name: "Public IP addresses", detail: "SKU, zone and allocation method", destination: "Validate support", status: "Blocked" },
      { name: "Private DNS zones", detail: "Links and private endpoint records", destination: "Re-link VNets", status: "Review" },
      { name: "VPN / ExpressRoute", detail: "Gateway, circuit and connection objects", destination: "Coordinate provider", status: "Blocked" },
      { name: "Load balancing", detail: "Load Balancer, App Gateway and Front Door", destination: "Validate backend health", status: "Review" }
    ]
  },
  {
    id: "compute",
    title: "Compute",
    subtitle: "Hosts, images and scale",
    icon: Server,
    phase: 3,
    items: [
      { name: "Virtual machines", detail: "VMs, disks, NICs and availability sets", destination: "Move resource group", status: "Ready" },
      { name: "VM scale sets", detail: "Models, extensions and autoscale rules", destination: "Validate orchestration mode", status: "Review" },
      { name: "Azure Kubernetes Service", detail: "Clusters, node pools and identities", destination: "Re-deploy cluster", status: "Blocked" },
      { name: "Container instances", detail: "Groups, volumes and identities", destination: "Re-deploy from template", status: "Ready" },
      { name: "Compute Gallery", detail: "Image definitions and versions", destination: "Replicate images", status: "Review" }
    ]
  },
  {
    id: "data",
    title: "Data & storage",
    subtitle: "Stateful services and protection",
    icon: Database,
    phase: 3,
    items: [
      { name: "Storage accounts", detail: "Blob, Files, queues and tables", destination: "Move or copy data", status: "Review" },
      { name: "Managed disks", detail: "OS, data disks and snapshots", destination: "Move with VM", status: "Ready" },
      { name: "Azure SQL", detail: "Servers, databases and elastic pools", destination: "Move or replicate", status: "Review" },
      { name: "Cosmos DB", detail: "Accounts, databases and containers", destination: "Re-create and migrate", status: "Blocked" },
      { name: "Key Vault", detail: "Secrets, keys, certificates and access", destination: "Re-create and restore", status: "Blocked" },
      { name: "Recovery Services vaults", detail: "Backup policies and protected items", destination: "Stop and re-protect", status: "Review" }
    ]
  },
  {
    id: "platform",
    title: "Apps & integration",
    subtitle: "Runtime and messaging services",
    icon: Code2,
    phase: 4,
    items: [
      { name: "App Service", detail: "Plans, apps, slots and certificates", destination: "Move supported resources", status: "Review" },
      { name: "Functions", detail: "Apps, hosting plans and bindings", destination: "Move with dependencies", status: "Review" },
      { name: "API Management", detail: "APIs, policies and named values", destination: "Backup and restore", status: "Blocked" },
      { name: "Service Bus", detail: "Namespaces, queues and topics", destination: "Re-create and bridge", status: "Blocked" },
      { name: "Event Grid / Event Hubs", detail: "Topics, subscriptions and streams", destination: "Re-create endpoints", status: "Review" },
      { name: "Logic Apps", detail: "Workflows, connections and identities", destination: "Re-deploy and authorize", status: "Review" },
      { name: "Container Registry", detail: "Registries, images and webhooks", destination: "Import images", status: "Ready" }
    ]
  },
  {
    id: "operations",
    title: "Security & operations",
    subtitle: "Control plane and observability",
    icon: ShieldCheck,
    phase: 5,
    items: [
      { name: "Defender for Cloud", detail: "Plans, recommendations and settings", destination: "Enable at subscription", status: "Ready" },
      { name: "Log Analytics", detail: "Workspaces, agents and solutions", destination: "Move or re-home", status: "Review" },
      { name: "Azure Monitor", detail: "Alerts, action groups and workbooks", destination: "Re-create rules", status: "Review" },
      { name: "Automation accounts", detail: "Runbooks, modules and schedules", destination: "Export and import", status: "Review" },
      { name: "Budgets & cost alerts", detail: "Thresholds, contacts and forecasts", destination: "Re-create after cutover", status: "Ready" },
      { name: "DevOps connections", detail: "Service principals and pipelines", destination: "Update subscription IDs", status: "Blocked" }
    ]
  }
];

const phases = [
  { number: 1, name: "Assess", detail: "Inventory & eligibility" },
  { number: 2, name: "Prepare", detail: "Landing zone & access" },
  { number: 3, name: "Move", detail: "Network, compute & data" },
  { number: 4, name: "Validate", detail: "Apps & integrations" },
  { number: 5, name: "Cut over", detail: "Operate & optimize" }
];

const statusStyles: Record<MigrationStatus, string> = {
  Ready: "ready",
  Review: "review",
  Blocked: "blocked"
};

export function MigrationMap() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<MigrationStatus | "All">("All");
  const [sourceName, setSourceName] = useState("Source subscription");
  const [destinationName, setDestinationName] = useState("Destination subscription");
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const allItems = categories.flatMap((category) => category.items);
  const readyCount = allItems.filter((item) => item.status === "Ready").length;
  const reviewCount = allItems.filter((item) => item.status === "Review").length;
  const blockedCount = allItems.filter((item) => item.status === "Blocked").length;

  const visibleCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return categories
      .filter((category) => activeCategory === "all" || category.id === activeCategory)
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const matchesQuery = !normalizedQuery
            || `${item.name} ${item.detail} ${item.destination}`.toLowerCase().includes(normalizedQuery);
          return matchesQuery && (statusFilter === "All" || item.status === statusFilter);
        })
      }))
      .filter((category) => category.items.length > 0);
  }, [activeCategory, query, statusFilter]);

  const toggleComplete = (name: string) => {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <main className="migration-page">
      <header className="migration-header">
        <a className="azure-brand" href="#top" aria-label="Azure migration map home">
          <span className="azure-mark"><Cloud size={20} strokeWidth={2.2} /></span>
          <span>Azure <strong>MoveMap</strong></span>
        </a>
        <div className="header-meta">
          <span className="saved-state"><Check size={14} /> Plan saved</span>
          <button className="icon-button" type="button" aria-label="Open activity"><Activity size={18} /></button>
          <button className="avatar-button" type="button" aria-label="Open account menu">KV</button>
        </div>
      </header>

      <section className="migration-hero" id="top">
        <div className="hero-copy">
          <span className="hero-kicker"><Sparkles size={14} /> Subscription migration workspace</span>
          <h1>Move with a clear line of sight.</h1>
          <p>Map every Azure dependency from source to destination, then work through the move in the right order.</p>
        </div>
        <div className="migration-route" aria-label="Subscription migration route">
          <label className="subscription-card source-card">
            <span>FROM</span>
            <span className="subscription-input-row">
              <CircleDot size={18} />
              <input value={sourceName} onChange={(event) => setSourceName(event.target.value)} aria-label="Source subscription name" />
            </span>
            <small>Current production estate</small>
          </label>
          <div className="route-arrow">
            <span>{allItems.length} components</span>
            <ArrowRight size={24} />
          </div>
          <label className="subscription-card destination-card">
            <span>TO</span>
            <span className="subscription-input-row">
              <CircleDot size={18} />
              <input value={destinationName} onChange={(event) => setDestinationName(event.target.value)} aria-label="Destination subscription name" />
            </span>
            <small>Target landing zone</small>
          </label>
        </div>
      </section>

      <section className="progress-panel" aria-label="Migration phases">
        {phases.map((phase, index) => (
          <div className="phase" key={phase.number}>
            <span className={`phase-number ${phase.number === 1 ? "active" : ""}`}>{phase.number}</span>
            <span className="phase-copy"><strong>{phase.name}</strong><small>{phase.detail}</small></span>
            {index < phases.length - 1 && <span className="phase-line" />}
          </div>
        ))}
      </section>

      <section className="migration-workspace">
        <aside className="map-sidebar">
          <div className="sidebar-heading">
            <span>RESOURCE MAP</span>
            <span>{allItems.length}</span>
          </div>
          <button
            className={`category-button ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => setActiveCategory("all")}
            type="button"
          >
            <Layers3 size={17} /><span>All components</span><small>{allItems.length}</small>
          </button>
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                className={`category-button ${activeCategory === category.id ? "active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
                type="button"
                key={category.id}
              >
                <Icon size={17} /><span>{category.title}</span><small>{category.items.length}</small>
              </button>
            );
          })}
          <div className="readiness-card">
            <Gauge size={20} />
            <div><span>Migration readiness</span><strong>{Math.round((readyCount / allItems.length) * 100)}%</strong></div>
            <div className="readiness-track"><span style={{ width: `${(readyCount / allItems.length) * 100}%` }} /></div>
            <p>{blockedCount} blockers need an owner before cutover.</p>
          </div>
        </aside>

        <div className="map-content">
          <div className="map-toolbar">
            <div>
              <span className="section-kicker">COMPONENT INVENTORY</span>
              <h2 className="section-title">{activeCategory === "all" ? "Complete migration map" : categories.find((item) => item.id === activeCategory)?.title}</h2>
            </div>
            <div className="toolbar-controls">
              <label className="search-control">
                <Search size={16} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources" aria-label="Search migration resources" />
              </label>
              <label className="filter-control">
                <Filter size={15} />
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as MigrationStatus | "All")} aria-label="Filter by migration status">
                  <option>All</option>
                  <option>Ready</option>
                  <option>Review</option>
                  <option>Blocked</option>
                </select>
                <ChevronDown size={14} />
              </label>
            </div>
          </div>

          <div className="status-summary">
            <button className={statusFilter === "Ready" ? "selected" : ""} onClick={() => setStatusFilter(statusFilter === "Ready" ? "All" : "Ready")} type="button">
              <span className="summary-dot ready" /><strong>{readyCount}</strong><span>Ready to move</span>
            </button>
            <button className={statusFilter === "Review" ? "selected" : ""} onClick={() => setStatusFilter(statusFilter === "Review" ? "All" : "Review")} type="button">
              <span className="summary-dot review" /><strong>{reviewCount}</strong><span>Needs review</span>
            </button>
            <button className={statusFilter === "Blocked" ? "selected" : ""} onClick={() => setStatusFilter(statusFilter === "Blocked" ? "All" : "Blocked")} type="button">
              <span className="summary-dot blocked" /><strong>{blockedCount}</strong><span>Move blockers</span>
            </button>
            <div className="completion-summary"><FileCheck2 size={16} /><span>{completed.size} of {allItems.length} checked</span></div>
          </div>

          <div className="category-grid">
            {visibleCategories.map((category) => {
              const Icon = category.icon;
              return (
                <article className="component-group" key={category.id}>
                  <header>
                    <span className={`category-icon ${category.id}`}><Icon size={19} /></span>
                    <div><h3>{category.title}</h3><p>{category.subtitle}</p></div>
                    <span className="phase-chip">Phase {category.phase}</span>
                  </header>
                  <div className="component-list">
                    {category.items.map((item) => {
                      const isComplete = completed.has(item.name);
                      return (
                        <button className={`component-row ${isComplete ? "complete" : ""}`} onClick={() => toggleComplete(item.name)} type="button" key={item.name}>
                          <span className="check-box">{isComplete && <Check size={13} />}</span>
                          <span className="component-source"><strong>{item.name}</strong><small>{item.detail}</small></span>
                          <ArrowRight className="item-arrow" size={16} />
                          <span className="component-target"><small>DESTINATION ACTION</small><strong>{item.destination}</strong></span>
                          <span className={`status-pill ${statusStyles[item.status]}`}><span />{item.status}</span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          {visibleCategories.length === 0 && (
            <div className="empty-state">
              <Boxes size={28} />
              <h3>No components found</h3>
              <p>Try another search or clear the status filter.</p>
              <button type="button" onClick={() => { setQuery(""); setStatusFilter("All"); }}>Clear filters</button>
            </div>
          )}

          <footer className="dependency-note">
            <Workflow size={20} />
            <div><strong>Dependency rule</strong><p>Move governance and network foundations first. Validate identity, DNS, private endpoints and monitoring again after every workload wave.</p></div>
            <HardDrive size={20} />
          </footer>
        </div>
      </section>
    </main>
  );
}
