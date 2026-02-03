import React, { useEffect, useMemo, useRef, useState } from 'react';
import Homepage from './components/Homepage.jsx';
import AdoptionSection from './components/AdoptionSection.jsx';
import ProductivitySection from './components/ProductivitySection.jsx';
import MarketSection from './components/MarketSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import RisksSection from './components/RisksSection.jsx';
import FilterPills from './components/FilterPills.jsx';

const API_BASE = 'http://localhost:4000/api';

// App: main dashboard shell, global filters, and data loading
export default function App() {
  const readUrlFilters = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      year: params.get('year') || '2025',
      developerType: params.get('developerType') || 'Senior',
      tool: params.get('tool') || 'AI-assisted'
    };
  };

  const [filters, setFilters] = useState({
    year: readUrlFilters().year,
    developerType: readUrlFilters().developerType,
    tool: readUrlFilters().tool
  });
  const [filterOptions, setFilterOptions] = useState({ years: [], developerTypes: [], tools: [] });
  const [data, setData] = useState({
    adoption: null,
    productivity: null,
    market: null,
    education: null,
    risks: null
  });
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const historyDebounceRef = useRef(null);
  const lastPushedRef = useRef('');

  useEffect(() => {
    // Fetch available filter options for UI controls
    fetch(`${API_BASE}/filters`)
      .then((res) => res.json())
      .then((payload) => setFilterOptions(payload))
      .catch(() => setFilterOptions({
        years: [2023, 2024, 2025],
        developerTypes: ['Junior', 'Mid', 'Senior', 'Non-developer'],
        tools: ['AI-assisted', 'Traditional']
      }));
  }, []);

  useEffect(() => {
    // Ensure selected filters exist in available options
    if (filterOptions.years.length === 0) return;

    setFilters((prev) => ({
      year: filterOptions.years.includes(Number(prev.year)) ? prev.year : String(filterOptions.years[0]),
      developerType: filterOptions.developerTypes.includes(prev.developerType)
        ? prev.developerType
        : filterOptions.developerTypes[0],
      tool: filterOptions.tools.includes(prev.tool) ? prev.tool : filterOptions.tools[0]
    }));
  }, [filterOptions]);

  useEffect(() => {
    // Fetch dashboard data whenever filters change
    setLoading(true);
    const params = new URLSearchParams({
      year: filters.year,
      developerType: filters.developerType,
      tool: filters.tool
    });

    Promise.all([
      fetch(`${API_BASE}/adoption?${params.toString()}`).then((res) => res.json()),
      fetch(`${API_BASE}/productivity?${params.toString()}`).then((res) => res.json()),
      fetch(`${API_BASE}/market?${params.toString()}`).then((res) => res.json()),
      fetch(`${API_BASE}/education?${params.toString()}`).then((res) => res.json()),
      fetch(`${API_BASE}/risks?${params.toString()}`).then((res) => res.json())
    ])
      .then(([adoption, productivity, market, education, risks]) => {
        setData({ adoption, productivity, market, education, risks });
      })
      .finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => {
    // Sync filters to URL for shareable dashboard views.
    const params = new URLSearchParams({
      year: filters.year,
      developerType: filters.developerType,
      tool: filters.tool
    });
    const nextSearch = `?${params.toString()}`;
    const hash = window.location.hash || '';
    // Always keep URL in sync without spamming history.
    window.history.replaceState(null, '', `${nextSearch}${hash}`);

    // Debounce pushState so back/forward gets meaningful steps.
    if (historyDebounceRef.current) {
      window.clearTimeout(historyDebounceRef.current);
    }
    historyDebounceRef.current = window.setTimeout(() => {
      const nextUrl = `${nextSearch}${window.location.hash || ''}`;
      if (lastPushedRef.current !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
        lastPushedRef.current = nextUrl;
      }
    }, 500);
  }, [filters]);

  useEffect(() => {
    // Handle back/forward navigation by reloading filters from URL.
    const onPopState = () => {
      setFilters(readUrlFilters());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const sections = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'adoption', label: 'Adoption' },
      { id: 'productivity', label: 'Productivity' },
      { id: 'market', label: 'Market' },
      { id: 'education', label: 'Education' },
      { id: 'risks', label: 'Risks' }
    ],
    []
  );

  const onFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const onNavClick = (event, targetId) => {
    event.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `${window.location.search}#${targetId}`);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const offsets = sections.map((section) => {
        const element = document.getElementById(section.id);
        if (!element) return { id: section.id, top: Infinity };
        const rect = element.getBoundingClientRect();
        return { id: section.id, top: rect.top };
      });
      const visible = offsets
        .filter((item) => item.top <= 120)
        .sort((a, b) => b.top - a.top)[0];
      if (visible && visible.id !== activeSection) {
        setActiveSection(visible.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, sections]);

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Vibe Coding Insights Dashboard</p>
          <h1>AI-Assisted Development in Focus</h1>
          <p className="subhead">
            Explore adoption, productivity, market impact, education shifts, and risk signals across the
            vibe coding landscape.
          </p>
        </div>
        <nav className="app-nav">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => onNavClick(e, section.id)}
              className={activeSection === section.id ? 'active' : undefined}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="filters" aria-label="Dashboard filters">
        <div className="filter-card">
          <label htmlFor="year">
            Year
            <span
              className="info"
              data-tooltip="Adjusts adoption, market, and sentiment snapshots by year."
            >
              i
            </span>
          </label>
          <select id="year" value={filters.year} onChange={(e) => onFilterChange('year', e.target.value)}>
            {filterOptions.years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-card">
          <label htmlFor="developerType">
            Developer type
            <span
              className="info"
              data-tooltip="Shifts productivity, learning, and QA metrics to match the selected persona."
            >
              i
            </span>
          </label>
          <select
            id="developerType"
            value={filters.developerType}
            onChange={(e) => onFilterChange('developerType', e.target.value)}
          >
            {filterOptions.developerTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-card">
          <label htmlFor="tool">
            Workflow mode
            <span
              className="info"
              data-tooltip="Compares AI-assisted vs traditional workflows across all sections."
            >
              i
            </span>
          </label>
          <select id="tool" value={filters.tool} onChange={(e) => onFilterChange('tool', e.target.value)}>
            {filterOptions.tools.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </select>
        </div>
      </section>

      {loading ? (
        <div className="loading">Loading dashboard data…</div>
      ) : (
        <main className="dashboard">
          <Homepage id="home" adoption={data.adoption} productivity={data.productivity} />
          <FilterPills filters={filters} />
          <AdoptionSection id="adoption" data={data.adoption} filters={filters} />
          <ProductivitySection id="productivity" data={data.productivity} filters={filters} />
          <MarketSection id="market" data={data.market} filters={filters} />
          <EducationSection id="education" data={data.education} filters={filters} />
          <RisksSection id="risks" data={data.risks} filters={filters} />
        </main>
      )}

      <footer className="app-footer">
        <p>Mock data for demonstration. Source references listed in the project prompt.</p>
      </footer>
    </div>
  );
}
