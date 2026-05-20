import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllContent, getFilters } from '../services/contentService';

const DashboardPage = () => {
    const [content, setContent] = useState([]);
    const [filters, setFilters] = useState({ types: [], statuses: [], genres: [] });
    const [activeFilters, setActiveFilters] = useState({ type: '', status: '', genre: '', search: '', sort: 'newest' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFilters();
        fetchContent();
    }, []);

    const fetchFilters = async () => {
        try {
            const { data } = await getFilters();
            setFilters(data);
        } catch (error) {
            console.error('Failed to load filters');
        }
    };

    const fetchContent = async (params = {}) => {
        setLoading(true);
        try {
            const { data } = await getAllContent({ ...activeFilters, ...params });
            setContent(data);
        } catch (error) {
            console.error('Failed to load content');
        }
        setLoading(false);
    };

    const handleFilterChange = (key, value) => {
        const newFilters = { ...activeFilters, [key]: value };
        setActiveFilters(newFilters);
        fetchContent(newFilters);
    };

    return (
        <div>
            <h1>Discover Content</h1>
            
            {/* Search & Filters */}
            <div style={{ marginBottom: '2rem', padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
                <input
                    type="text"
                    placeholder="Search titles..."
                    value={activeFilters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem' }}
                />
                
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <select value={activeFilters.type} onChange={(e) => handleFilterChange('type', e.target.value)} style={{ padding: '0.5rem' }}>
                        <option value="">All Types</option>
                        {filters.types.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    
                    <select value={activeFilters.status} onChange={(e) => handleFilterChange('status', e.target.value)} style={{ padding: '0.5rem' }}>
                        <option value="">All Statuses</option>
                        {filters.statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    
                    <select value={activeFilters.genre} onChange={(e) => handleFilterChange('genre', e.target.value)} style={{ padding: '0.5rem' }}>
                        <option value="">All Genres</option>
                        {filters.genres.map(g => <option key={g.slug} value={g.slug}>{g.name}</option>)}
                    </select>
                    
                    <select value={activeFilters.sort} onChange={(e) => handleFilterChange('sort', e.target.value)} style={{ padding: '0.5rem' }}>
                        <option value="newest">Newest</option>
                        <option value="popular">Most Popular</option>
                        <option value="rating">Highest Rated</option>
                    </select>
                </div>
            </div>

            {/* Content Grid */}
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    {content.map(item => (
                        <Link to={`/content/${item.id}`} key={item.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', transition: 'transform 0.2s' }}>
                                <div style={{ height: '300px', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {item.cover_image ? (
                                        <img src={item.cover_image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <span>No Image</span>
                                    )}
                                </div>
                                <div style={{ padding: '1rem' }}>
                                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.title}</h3>
                                    <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>{item.type_name} • {item.status_name}</p>
                                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>⭐ {item.rating} | 👁 {item.views}</p>
                                    {item.genres && <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: '#888' }}>{item.genres}</p>}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DashboardPage;