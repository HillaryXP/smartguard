import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package, CheckCircle2, AlertTriangle, XCircle, Plus, Search,
  LayoutGrid, Bell, ScanBarcode, FileText, Settings,
  LogOut, ChevronDown, RefreshCw, Download, Edit, Trash2, Menu, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const FILTERS = ['all', 'active', 'expiring_soon', 'expired'];
const FILTER_LABELS = { all: 'All', active: 'Active', expiring_soon: 'Expiring Soon', expired: 'Expired' };

// Helper functions
const now = new Date();
const daysLeft = (expiryDate) => Math.ceil((new Date(expiryDate) - now) / 86400000);
const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

const statusPill = (status) => {
  if (status === 'active') return `<span class="status-pill" style="background:var(--chip-active-bg);color:var(--chip-active-txt)"><span class="status-dot" style="background:var(--chip-active-txt)"></span>Active</span>`;
  if (status === 'expiring_soon') return `<span class="status-pill" style="background:var(--chip-exp-bg);color:var(--chip-exp-txt)"><span class="status-dot" style="background:var(--chip-exp-txt)"></span>Expiring</span>`;
  return `<span class="status-pill" style="background:var(--chip-dead-bg);color:var(--chip-dead-txt)"><span class="status-dot" style="background:var(--chip-dead-txt)"></span>Expired</span>`;
};

const catPill = (category) => {
  const colors = {
    Food: 'cat-active',
    Medicine: 'cat-expiring',
    Dairy: 'cat-expiring',
    Beverages: 'cat-active',
    Bakery: 'cat-expired',
    Household: 'cat-active'
  };
  return `<span class="cat-pill ${colors[category] || 'cat-active'}">${category || 'Other'}</span>`;
};

const daysCell = (expiryDate) => {
  const n = daysLeft(expiryDate);
  if (n <= 0) return `<span style="color:#f87171;font-weight:700">${Math.abs(n)}d ago</span>`;
  if (n <= 7) return `<span style="color:#fbbf24;font-weight:700">${n}d</span>`;
  return `<span style="color:#4ade80;font-weight:600">${n}d</span>`;
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, expiring_soon: 0, expired: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState('overview');
  const notifCount = products.filter(p => p.status === 'expiring_soon' || p.status === 'expired').length;
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, sRes] = await Promise.all([
        api.get('/products'),
        api.get('/products/stats/summary'),
      ]);
      setProducts(pRes.data);
      setStats(sRes.data);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete product');
    }
  };

  const filtered = products.filter(p => {
    const matchFilter = filter === 'all' || p.status === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        (p.brand || '').toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // Calculate expiry distribution for the bar chart
  const getExpiryDistribution = () => {
    const distribution = { '7d+': 0, '3-7d': 0, '0-3d': 0, 'expired': 0 };
    products.forEach(p => {
      const days = daysLeft(p.expiryDate);
      if (days > 7) distribution['7d+']++;
      else if (days > 3) distribution['3-7d']++;
      else if (days > 0) distribution['0-3d']++;
      else distribution['expired']++;
    });
    return distribution;
  };

  const expiryDist = getExpiryDistribution();

  // Navigation items
  const navItems = [
    { id: 'overview', icon: LayoutGrid, label: 'Overview' },
    { id: 'products', icon: Package, label: 'Products', badge: stats.total },
    { id: 'notifications', icon: Bell, label: 'Notifications', badge: notifCount },
    { id: 'scanner', icon: ScanBarcode, label: 'Scanner' },
    { id: 'reports', icon: FileText, label: 'Reports' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="dashboard-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            zIndex: 999,
          }}
        />
      )}
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo" onClick={() => { setCurrentPage('overview'); setSidebarOpen(false); }}>
          <div className="logo-tile">
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M10 2.5L4 6v8l6 3.5L16 14V6L10 2.5z" stroke="#0e120d" strokeWidth="1.8" strokeLinejoin="round"/>
              <path d="M7.5 10h5M10 7.5v5" stroke="#0e120d" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', lineHeight: 1 }}>Dashboard</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.01em', lineHeight: 1.2, marginTop: 1 }}>ExpiryGuard</div>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label" style={{ marginTop: 0 }}>Main</div>
          {navItems.slice(0, 3).map(item => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => { setCurrentPage(item.id); setSidebarOpen(false); }}
            >
              <item.icon size={16} />
              {item.label}
              {item.badge > 0 && <span className="sidebar-badge">{item.badge}</span>}
            </button>
          ))}

          <div className="sidebar-section-label" style={{ marginTop: 8 }}>Manage</div>
          {navItems.slice(3).map(item => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => { setCurrentPage(item.id); setSidebarOpen(false); }}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User footer */}
        <div className="sidebar-footer" onClick={() => navigate('/profile')}>
          <div className="sidebar-avatar">{getInitials(user?.name)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{user?.name || 'User'}</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{user?.email || 'admin@example.com'}</div>
          </div>
          <LogOut size={14} style={{ color: 'var(--color-text-muted)', cursor: 'pointer' }} onClick={(e) => { e.stopPropagation(); handleLogout(); }} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Topbar */}
        <header className="dashboard-topbar">
          <button
            className="topbar-btn mobile-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ display: 'none' }}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="topbar-search" style={!sidebarOpen ? {} : { display: 'none' }}>
            <Search size={15} />
            <input
              type="text"
              placeholder="Search products, alerts…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="topbar-spacer"></div>
          <Link to="/add-product" className="topbar-btn primary">
            <Plus size={15} />
            Add Product
          </Link>
          <button className="topbar-btn" onClick={fetchData}>
            <RefreshCw size={15} />
            Refresh
          </button>
          <button className="topbar-btn">
            <Download size={15} />
            Export
          </button>
          <button className="topbar-btn" style={{ position: 'relative' }} onClick={() => setCurrentPage('notifications')}>
            <Bell size={15} />
            {notifCount > 0 && (
              <span style={{ position: 'absolute', top: 5, right: 5, width: 7, height: 7, borderRadius: '50%', background: 'var(--color-brand-primary)', border: '1.5px solid var(--color-bg-surface)' }}></span>
            )}
          </button>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          {currentPage === 'overview' && (
            <>
              {/* Header */}
              <div style={{ marginBottom: 24, display: 'flex', alignItems: 'flexStart', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div className="eyebrow">Overview</div>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Hi, <span style={{ fontStyle: 'italic', color: 'var(--color-brand-primary)' }}>{user?.name?.split(' ')[0] || 'User'}</span>
                  </h1>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>Your ExpiryGuard inventory overview is here!</p>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link to="/add-product" className="topbar-btn primary">
                    <ScanBarcode size={14} />
                    Scan Product
                  </Link>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'flexStart', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: 8 }}>Total Products</div>
                    </div>
                    <div className="stat-icon-wrap" style={{ background: 'var(--color-brand-subtle)', border: '1px solid rgba(200,245,58,.2)' }}>
                      <Package size={18} style={{ color: 'var(--color-brand-primary)' }} />
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 6 }}>{stats.total}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>items tracked</div>
                </div>

                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'flexStart', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: 8, color: '#4ade80' }}>Active</div>
                    </div>
                    <div className="stat-icon-wrap" style={{ background: 'rgba(74,222,128,.1)', border: '1px solid rgba(74,222,128,.2)' }}>
                      <CheckCircle2 size={18} style={{ color: '#4ade80' }} />
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: '#4ade80', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 6 }}>{stats.active}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>products in good standing</div>
                </div>

                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'flexStart', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: 8, color: '#fbbf24' }}>Expiring Soon</div>
                    </div>
                    <div className="stat-icon-wrap" style={{ background: 'rgba(251,191,36,.1)', border: '1px solid rgba(251,191,36,.2)' }}>
                      <AlertTriangle size={18} style={{ color: '#fbbf24' }} />
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: '#fbbf24', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 6 }}>{stats.expiring_soon}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>expire within 7 days</div>
                </div>

                <div className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'flexStart', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: 8, color: '#f87171' }}>Expired</div>
                    </div>
                    <div className="stat-icon-wrap" style={{ background: 'rgba(248,113,113,.1)', border: '1px solid rgba(248,113,113,.2)' }}>
                      <XCircle size={18} style={{ color: '#f87171' }} />
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: '#f87171', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 6 }}>{stats.expired}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>need immediate removal</div>
                </div>
              </div>

              {/* Chart Row */}
              <div className="chart-row">
                <div className="k-card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: 2 }}>Inventory</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--color-text-primary)' }}>Recently Added Products</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="topbar-btn" style={{ fontSize: 12, padding: '5px 12px' }} onClick={() => setCurrentPage('products')}>View All</button>
                    </div>
                  </div>
                  <div className="table-wrap">
                    {loading ? (
                      <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>Loading...</div>
                    ) : filtered.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>
                        <Package size={32} style={{ marginBottom: 8, opacity: 0.5 }} />
                        <p>No products found</p>
                        <Link to="/add-product" className="topbar-btn primary" style={{ marginTop: 12, display: 'inline-flex' }}>
                          <Plus size={14} /> Add Product
                        </Link>
                      </div>
                    ) : (
                      <table className="dashboard-table">
                        <thead>
                          <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Expires</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.slice(0, 5).map(p => (
                            <tr key={p._id}>
                              <td>
                                <div className="product-cell">
                                  <div className="product-thumb">
                                    <Package size={16} />
                                  </div>
                                  <div>
                                    <div className="product-name">{p.name}</div>
                                    <div className="product-sub">{p.brand || 'No brand'}</div>
                                  </div>
                                </div>
                              </td>
                              <td dangerouslySetInnerHTML={{ __html: catPill(p.category) }}></td>
                              <td dangerouslySetInnerHTML={{ __html: statusPill(p.status) }}></td>
                              <td style={{ color: 'var(--color-text-muted)' }}>{fmt(p.expiryDate)}</td>
                              <td>
                                <Link to={`/products/${p._id}`} className="action-btn">
                                  <Edit size={13} />
                                </Link>
                                <button className="action-btn del" onClick={() => handleDelete(p._id)}>
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>

                {/* Right column */}
                <div className="right-col">
                  <div className="k-card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                      <div>
                        <div className="eyebrow" style={{ marginBottom: 2 }}>Storage</div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>Expiry Breakdown</div>
                      </div>
                    </div>
                    <div className="big-num" style={{ fontSize: 26 }}>
                      {stats.total} <span className="cat-pill cat-active" style={{ fontSize: 10 }}>+{stats.total > 0 ? 3 : 0}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 16 }}>total products tracked</div>

                    <div className="bar-row">
                      <div className="bar-label-time">7d+</div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${stats.total ? (expiryDist['7d+'] / stats.total * 100) : 0}%`, background: 'var(--color-brand-primary)' }}></div></div>
                      <div className="bar-val">{expiryDist['7d+']}</div>
                    </div>
                    <div className="bar-row">
                      <div className="bar-label-time">3–7d</div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${stats.total ? (expiryDist['3-7d'] / stats.total * 100) : 0}%`, background: '#fbbf24' }}></div></div>
                      <div className="bar-val">{expiryDist['3-7d']}</div>
                    </div>
                    <div className="bar-row">
                      <div className="bar-label-time">0–3d</div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${stats.total ? (expiryDist['0-3d'] / stats.total * 100) : 0}%`, background: '#f87171' }}></div></div>
                      <div className="bar-val">{expiryDist['0-3d']}</div>
                    </div>
                    <div className="bar-row">
                      <div className="bar-label-time">Gone</div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${stats.total ? (expiryDist['expired'] / stats.total * 100) : 0}%`, background: '#f87171', opacity: 0.5 }}></div></div>
                      <div className="bar-val">{expiryDist['expired']}</div>
                    </div>
                    <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>Days until expiry distribution</div>
                  </div>

                  <div className="k-card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>Quick Metrics</div>
                      <AlertTriangle size={15} style={{ color: 'var(--color-text-muted)' }} />
                    </div>
                    <div className="metric-row" style={{ padding: '8px 0' }}>
                      <div className="metric-dot" style={{ background: '#2dd4bf' }}></div>
                      <div className="metric-info">
                        <div className="metric-name">Barcode Scans</div>
                        <div className="metric-sub">Total scans all time</div>
                      </div>
                      <div className="metric-val">38</div>
                    </div>
                    <div className="metric-row" style={{ padding: '8px 0' }}>
                      <div className="metric-dot" style={{ background: '#60a5fa' }}></div>
                      <div className="metric-info">
                        <div className="metric-name">Auto-filled</div>
                        <div className="metric-sub">From Open Food Facts</div>
                      </div>
                      <div className="metric-val">31</div>
                    </div>
                    <div className="metric-row" style={{ padding: '8px 0' }}>
                      <div className="metric-dot" style={{ background: 'var(--color-brand-primary)' }}></div>
                      <div className="metric-info">
                        <div className="metric-name">Avg. Expiry</div>
                        <div className="metric-sub">Days across inventory</div>
                      </div>
                      <div className="metric-val">18d</div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {currentPage === 'products' && (
            <>
              <div style={{ marginBottom: 24 }}>
                <div className="eyebrow">Inventory</div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  All <span style={{ fontStyle: 'italic', color: 'var(--color-brand-primary)' }}>Products</span>
                </h1>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>Manage your full product inventory and expiry tracking.</p>
              </div>

              <div className="filter-row">
                <div className="filter-tabs">
                  {FILTERS.map(f => (
                    <button
                      key={f}
                      className={`filter-tab ${filter === f ? 'active' : ''}`}
                      onClick={() => setFilter(f)}
                    >
                      {FILTER_LABELS[f]} ({f === 'all' ? stats.total : f === 'active' ? stats.active : f === 'expiring_soon' ? stats.expiring_soon : stats.expired})
                    </button>
                  ))}
                </div>
                <div className="topbar-search" style={{ maxWidth: 220 }}>
                  <Search size={15} />
                  <input
                    type="text"
                    placeholder="Search…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ paddingRight: 10 }}
                  />
                </div>
              </div>

              <div className="k-card">
                <div className="table-wrap">
                  {loading ? (
                    <div style={{ textAlign: 'center', padding: 40 }}>Loading...</div>
                  ) : filtered.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 60 }}>
                      <Package size={48} style={{ color: 'var(--color-text-muted)', marginBottom: 12, opacity: 0.5 }} />
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 8 }}>No products found</h3>
                      <p style={{ color: 'var(--color-text-muted)', marginBottom: 16 }}>Add your first product to start tracking</p>
                      <Link to="/add-product" className="topbar-btn primary">
                        <Plus size={14} /> Add Product
                      </Link>
                    </div>
                  ) : (
                    <table className="dashboard-table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>Status</th>
                          <th>Expiry Date</th>
                          <th>Days Left</th>
                          <th>Qty</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map(p => (
                          <tr key={p._id}>
                            <td>
                              <div className="product-cell">
                                <div className="product-thumb">
                                  <Package size={16} />
                                </div>
                                <div>
                                  <div className="product-name">{p.name}</div>
                                  <div className="product-sub">{p.brand || 'No brand'}</div>
                                </div>
                              </div>
                            </td>
                            <td dangerouslySetInnerHTML={{ __html: catPill(p.category) }}></td>
                            <td dangerouslySetInnerHTML={{ __html: statusPill(p.status) }}></td>
                            <td style={{ color: 'var(--color-text-muted)' }}>{fmt(p.expiryDate)}</td>
                            <td dangerouslySetInnerHTML={{ __html: daysCell(p.expiryDate) }}></td>
                            <td style={{ color: 'var(--color-text-secondary)' }}>{p.quantity} {p.unit}</td>
                            <td>
                              <Link to={`/products/${p._id}`} className="action-btn">
                                <Edit size={13} />
                              </Link>
                              <button className="action-btn del" onClick={() => handleDelete(p._id)}>
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </>
          )}

          {currentPage === 'notifications' && (
            <>
              <div style={{ marginBottom: 24, display: 'flex', alignItems: 'flexStart', justifyContent: 'space-between' }}>
                <div>
                  <div className="eyebrow">Alerts</div>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Notification <span style={{ fontStyle: 'italic', color: 'var(--color-brand-primary)' }}>History</span>
                  </h1>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>All email alerts and system notifications.</p>
                </div>
                <span className="cat-pill cat-expiring" style={{ fontSize: 12, padding: '5px 12px' }}>{notifCount} Unread</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {products.filter(p => p.status === 'expiring_soon' || p.status === 'expired').slice(0, 5).map((p, i) => (
                  <div key={p._id} className="k-card" style={{ padding: '14px 16px', borderLeft: i === 0 ? '3px solid var(--color-brand-primary)' : '3px solid transparent' }}>
                    <div style={{ display: 'flex', alignItems: 'flexStart', gap: 12 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: p.status === 'expired' ? 'rgba(248,113,113,.1)' : 'rgba(251,191,36,.1)',
                        border: `1px solid ${p.status === 'expired' ? 'rgba(248,113,113,.3)' : 'rgba(251,191,36,.3)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Bell size={16} style={{ color: p.status === 'expired' ? '#f87171' : '#fbbf24' }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2 }}>
                          {p.name} — {daysLeft(p.expiryDate) <= 0 ? 'Expired' : `${daysLeft(p.expiryDate)} Days Left`}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                          {p.status === 'expired'
                            ? `This product expired on ${fmt(p.expiryDate)}. An expiry email has been sent to your account.`
                            : `This product expires on ${fmt(p.expiryDate)}. A ${daysLeft(p.expiryDate) <= 3 ? '3' : '7'}-day advance alert has been triggered.`
                          }
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                        {i === 0 ? '2 hours ago' : i === 1 ? '5 hours ago' : i === 2 ? '1 day ago' : `${i + 2} days ago`}
                      </div>
                    </div>
                  </div>
                ))}
                {products.filter(p => p.status === 'expiring_soon' || p.status === 'expired').length === 0 && (
                  <div className="k-card" style={{ padding: 40, textAlign: 'center' }}>
                    <Bell size={32} style={{ color: 'var(--color-text-muted)', marginBottom: 8, opacity: 0.5 }} />
                    <p style={{ color: 'var(--color-text-muted)' }}>No notifications</p>
                  </div>
                )}
              </div>
            </>
          )}

          {currentPage === 'scanner' && (
            <>
              <div style={{ marginBottom: 24 }} className="scanner-page">
                <div className="eyebrow">Add Product</div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  Barcode <span style={{ fontStyle: 'italic', color: 'var(--color-brand-primary)' }}>Scanner</span>
                </h1>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>Scan or enter manually to track a new product.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="k-card" style={{ padding: 20 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Camera Scanner</div>
                  <div style={{
                    background: 'var(--color-bg-base)', border: '1px solid var(--color-border)',
                    borderRadius: 12, height: 200, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16,
                    position: 'relative', overflow: 'hidden'
                  }}>
                    <div style={{ position: 'absolute', top: 16, left: 16, width: 20, height: 20, borderTop: '2px solid var(--color-brand-primary)', borderLeft: '2px solid var(--color-brand-primary)', borderRadius: 2 }}></div>
                    <div style={{ position: 'absolute', top: 16, right: 16, width: 20, height: 20, borderTop: '2px solid var(--color-brand-primary)', borderRight: '2px solid var(--color-brand-primary)', borderRadius: 2 }}></div>
                    <div style={{ position: 'absolute', bottom: 16, left: 16, width: 20, height: 20, borderBottom: '2px solid var(--color-brand-primary)', borderLeft: '2px solid var(--color-brand-primary)', borderRadius: 2 }}></div>
                    <div style={{ position: 'absolute', bottom: 16, right: 16, width: 20, height: 20, borderBottom: '2px solid var(--color-brand-primary)', borderRight: '2px solid var(--color-brand-primary)', borderRadius: 2 }}></div>
                    <ScanBarcode size={32} style={{ color: 'var(--color-text-muted)' }} />
                    <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Click to activate camera</span>
                  </div>
                  <button className="topbar-btn primary" style={{ width: '100%', justifyContent: 'center', gap: 8, padding: 10 }}>
                    <ScanBarcode size={15} />
                    Activate Scanner
                  </button>
                </div>

                <div className="k-card" style={{ padding: 20 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Manual Entry</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Barcode (optional)</div>
                      <input className="k-input" type="text" placeholder="e.g. 7394376616241" />
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Product Name *</div>
                      <input className="k-input" type="text" placeholder="e.g. Organic Oat Milk" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Brand</div>
                        <input className="k-input" type="text" placeholder="Brand name" />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Category</div>
                        <input className="k-input" type="text" placeholder="Category" />
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Expiry Date *</div>
                      <input className="k-input" type="date" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Quantity</div>
                        <input className="k-input" type="number" defaultValue={1} min={1} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Unit</div>
                        <select className="k-input" style={{ cursor: 'pointer' }}>
                          <option>pieces</option>
                          <option>bottles</option>
                          <option>packs</option>
                          <option>cartons</option>
                          <option>kg</option>
                          <option>litres</option>
                        </select>
                      </div>
                    </div>
                    <Link to="/add-product" className="topbar-btn primary" style={{ width: '100%', justifyContent: 'center', gap: 8, padding: 10, marginTop: 4, textDecoration: 'none' }}>
                      <CheckCircle2 size={14} />
                      Save Product
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}

          {currentPage === 'reports' && (
            <>
              <div style={{ marginBottom: 24 }} className="reports-page">
                <div className="eyebrow">Reports</div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  Expiry <span style={{ fontStyle: 'italic', color: 'var(--color-brand-primary)' }}>Reports</span>
                </h1>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>Generate and export detailed expiry and notification reports.</p>
              </div>

              {/* Dynamic Stats */}
              {(() => {
                const total = products.length;
                const active = products.filter(p => p.status === 'active').length;
                const expiring = products.filter(p => p.status === 'expiring_soon').length;
                const expired = products.filter(p => p.status === 'expired').length;
                const catchRate = total > 0 ? Math.round((active / total) * 100) : 0;
                const expiringRate = total > 0 ? Math.round((expiring / total) * 100) : 0;

                return (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
                    <div className="k-card" style={{ padding: 20, textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#4ade80', marginBottom: 6 }}>{catchRate}%</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Products in good standing</div>
                    </div>
                    <div className="k-card" style={{ padding: 20, textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#fbbf24', marginBottom: 6 }}>{expiringRate}%</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Products expiring soon</div>
                    </div>
                    <div className="k-card" style={{ padding: 20, textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#f87171', marginBottom: 6 }}>{expired}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Products expired</div>
                    </div>
                  </div>
                );
              })()}

              <div className="k-card" style={{ padding: 20 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Product Inventory Report</div>
                {products.length === 0 ? (
                  <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: 20 }}>No products in inventory</p>
                ) : (
                  <table className="dashboard-table">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Expires</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 10).map(p => (
                        <tr key={p._id}>
                          <td><span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>{p.name}</span></td>
                          <td dangerouslySetInnerHTML={{ __html: catPill(p.category) }}></td>
                          <td dangerouslySetInnerHTML={{ __html: statusPill(p.status) }}></td>
                          <td style={{ color: 'var(--color-text-muted)' }}>{fmt(p.expiryDate)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {currentPage === 'settings' && (
            <>
              <div style={{ marginBottom: 24 }} className="settings-page">
                <div className="eyebrow">Configuration</div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  Account <span style={{ fontStyle: 'italic', color: 'var(--color-brand-primary)' }}>Settings</span>
                </h1>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>Manage your profile, notifications, and preferences.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 12 }}>Profile</div>
                    <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6 }}>
                        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--color-brand-subtle)', border: '2px solid var(--color-brand-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--color-brand-primary)' }}>
                          {getInitials(user?.name)}
                        </div>
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)' }}>{user?.name || 'User'}</div>
                          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{user?.email || 'user@example.com'} · Admin</div>
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Full Name</div>
                        <input className="k-input" type="text" defaultValue={user?.name || ''} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Email Address</div>
                        <input className="k-input" type="email" defaultValue={user?.email || ''} />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 12 }}>Notification Preferences</div>
                    <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 12, padding: 0, display: 'flex', flexDirection: 'column' }}>
                      {[
                        { label: '7-Day Advance Alert', desc: 'Email when product expires in 7 days', on: true },
                        { label: '3-Day Alert', desc: 'Email when product expires in 3 days', on: true },
                        { label: 'Expiry Day Alert', desc: 'Email on the day product expires', on: true },
                        { label: 'Weekly Summary', desc: 'Weekly digest of inventory status', on: false },
                      ].map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: i < 3 ? '1px solid var(--color-border-muted)' : 'none' }}>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2 }}>{item.label}</div>
                            <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{item.desc}</div>
                          </div>
                          <div style={{
                            width: 40, height: 22, borderRadius: '50%',
                            background: item.on ? 'var(--color-brand-primary)' : 'var(--color-bg-elevated)',
                            border: `1px solid ${item.on ? 'var(--color-brand-primary)' : 'var(--color-border)'}`,
                            position: 'relative', cursor: 'pointer', flexShrink: 0,
                            transition: 'background 200ms, border-color 200ms'
                          }}>
                            <div style={{
                              position: 'absolute', top: 2, left: item.on ? 20 : 2,
                              width: 16, height: 16, borderRadius: '50%',
                              background: item.on ? 'var(--color-text-inverse)' : 'var(--color-text-muted)',
                              transition: 'transform 200ms'
                            }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
