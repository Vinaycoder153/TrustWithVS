import { useState, useMemo } from 'react';
import { Search, Star, Filter, ChevronDown, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sampleServices } from '../data/mockData';

const categories = ['All', 'Fraud', 'Cyber', 'Media', 'Identity', 'Digital'];
const sortOptions = ['Best Match', 'Highest Rated', 'Price: Low to High', 'Price: High to Low'];

function ServiceCard({ service }) {
  return (
    <div className="card p-5">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
          {service.provider.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-white truncate" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>{service.title}</h3>
          <p className="text-xs neon-text-cyan">{service.provider.name}</p>
        </div>
        {service.provider.verified && (
          <span className="text-xs px-1.5 py-0.5 rounded flex items-center gap-1 flex-shrink-0" style={{ background: 'rgba(0,255,159,0.15)', color: 'var(--neon-green)', border: '1px solid rgba(0,255,159,0.3)' }}>
            <Check size={10} /> Verified
          </span>
        )}
      </div>
      <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{service.description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Star size={13} className="text-yellow-400" fill="currentColor" />
          <span className="text-sm font-semibold text-white">{service.rating}</span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({service.reviews})</span>
        </div>
        <span className="font-bold text-lg neon-text-cyan">${service.price}</span>
      </div>
      <Link to={`/services/${service.id}`} className="btn-primary w-full text-center block mt-4 py-2 text-sm">
        View & Book
      </Link>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="card p-5 animate-pulse">
      <div className="flex gap-3 mb-3">
        <div className="w-12 h-12 rounded-full" style={{ background: 'var(--bg-tertiary)' }} />
        <div className="flex-1">
          <div className="h-4 rounded mb-2" style={{ background: 'var(--bg-tertiary)' }} />
          <div className="h-3 rounded w-2/3" style={{ background: 'var(--bg-tertiary)' }} />
        </div>
      </div>
      <div className="h-3 rounded mb-2" style={{ background: 'var(--bg-tertiary)' }} />
      <div className="h-3 rounded w-4/5 mb-4" style={{ background: 'var(--bg-tertiary)' }} />
      <div className="h-8 rounded" style={{ background: 'var(--bg-tertiary)' }} />
    </div>
  );
}

export default function Services() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Best Match');
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [loading] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const debounceRef = useState(null);
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    clearTimeout(debounceRef[0]);
    debounceRef[0] = setTimeout(() => setDebouncedSearch(e.target.value), 300);
  };

  const filtered = useMemo(() => {
    let result = [...sampleServices];
    if (debouncedSearch) result = result.filter(s => s.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || s.provider.name.toLowerCase().includes(debouncedSearch.toLowerCase()));
    if (category !== 'All') result = result.filter(s => s.category.toLowerCase() === category.toLowerCase());
    if (minRating > 0) result = result.filter(s => s.rating >= minRating);
    result = result.filter(s => s.price >= priceRange[0] && s.price <= priceRange[1]);
    if (sort === 'Highest Rated') result.sort((a, b) => b.rating - a.rating);
    else if (sort === 'Price: Low to High') result.sort((a, b) => a.price - b.price);
    else if (sort === 'Price: High to Low') result.sort((a, b) => b.price - a.price);
    return result;
  }, [debouncedSearch, category, minRating, priceRange, sort]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--bg-dark)' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Browse <span className="gradient-text">Services</span>
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Find verified Trust & Safety experts for your needs</p>
        </div>

        {/* Search and Filters */}
        <div className="card p-6 mb-8">
          {/* Search */}
          <div className="relative mb-6">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search services or experts..."
              className="input-field pl-10"
            />
            {search && (
              <button onClick={() => { setSearch(''); setDebouncedSearch(''); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-4 items-end">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                  style={{
                    background: category === cat ? 'linear-gradient(135deg, #00D9FF, #0066FF)' : 'var(--bg-tertiary)',
                    color: category === cat ? '#0A0E27' : 'var(--text-muted)',
                    border: category === cat ? 'none' : '1px solid var(--border)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 ml-auto items-center">
              {/* Min Rating */}
              <div className="flex items-center gap-2">
                <Star size={16} className="text-yellow-400" />
                <select
                  value={minRating}
                  onChange={e => setMinRating(Number(e.target.value))}
                  className="input-field w-auto py-2 text-sm"
                >
                  <option value={0}>Any Rating</option>
                  <option value={4}>4+ Stars</option>
                  <option value={4.5}>4.5+ Stars</option>
                </select>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="input-field w-auto py-2 text-sm"
                >
                  {sortOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Showing <span className="text-white font-semibold">{paginated.length}</span> of <span className="text-white font-semibold">{filtered.length}</span> services
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>No services found</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your filters or search terms</p>
            <button onClick={() => { setSearch(''); setDebouncedSearch(''); setCategory('All'); setMinRating(0); }} className="btn-secondary mt-6">
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map(service => <ServiceCard key={service.id} service={service} />)}
            </div>
            {hasMore && (
              <div className="text-center mt-10">
                <button onClick={() => setPage(p => p + 1)} className="btn-secondary px-8">
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
