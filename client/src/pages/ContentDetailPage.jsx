import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getContentById } from '../services/contentService';

const ContentDetailPage = () => {
    const { id } = useParams();
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContent();
    }, [id]);

    const fetchContent = async () => {
        try {
            const { data } = await getContentById(id);
            setContent(data);
        } catch (error) {
            console.error('Failed to load content');
        }
        setLoading(false);
    };

    if (loading) return <p>Loading...</p>;
    if (!content) return <p>Content not found</p>;

    return (
        <div>
            <div style={{ 
                height: '300px', 
                background: content.banner_image ? `url(${content.banner_image})` : '#1a1a2e',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '8px',
                marginBottom: '2rem'
            }} />
            
            <div style={{ display: 'flex', gap: '2rem' }}>
                <div style={{ flexShrink: 0 }}>
                    <div style={{ width: '200px', height: '300px', background: '#e0e0e0', borderRadius: '8px', overflow: 'hidden' }}>
                        {content.cover_image ? (
                            <img src={content.cover_image} alt={content.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>No Image</div>
                        )}
                    </div>
                </div>
                
                <div style={{ flex: 1 }}>
                    <h1>{content.title}</h1>
                    {content.native_title && <p style={{ color: '#666' }}>{content.native_title}</p>}
                    
                    <div style={{ display: 'flex', gap: '1rem', margin: '1rem 0', flexWrap: 'wrap' }}>
                        <span style={{ padding: '0.25rem 0.75rem', background: '#f0f0f0', borderRadius: '20px' }}>{content.type_name}</span>
                        <span style={{ padding: '0.25rem 0.75rem', background: '#f0f0f0', borderRadius: '20px' }}>{content.status_name}</span>
                        <span style={{ padding: '0.25rem 0.75rem', background: '#f0f0f0', borderRadius: '20px' }}>{content.release_year}</span>
                    </div>
                    
                    <p><strong>Author:</strong> {content.author || 'Unknown'}</p>
                    <p><strong>Studio:</strong> {content.studio || 'Unknown'}</p>
                    
                    <div style={{ marginTop: '1rem' }}>
                        <h3>Synopsis</h3>
                        <p>{content.synopsis || 'No synopsis available.'}</p>
                    </div>
                    
                    {content.genres && content.genres.length > 0 && (
                        <div style={{ marginTop: '1rem' }}>
                            <h3>Genres</h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {content.genres.map(g => (
                                    <span key={g.slug} style={{ padding: '0.25rem 0.75rem', background: '#e3f2fd', borderRadius: '20px', fontSize: '0.9rem' }}>
                                        {g.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div style={{ marginTop: '1rem' }}>
                        <p>⭐ {content.rating} | 👁 {content.views} views</p>
                    </div>
                </div>
            </div>
            
            <div style={{ marginTop: '2rem' }}>
                <Link to="/dashboard">
                    <button style={{ padding: '0.75rem 1.5rem', cursor: 'pointer' }}>← Back to Dashboard</button>
                </Link>
            </div>
        </div>
    );
};

export default ContentDetailPage;