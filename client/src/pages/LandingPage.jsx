import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to OtakuArchive</h1>
            <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
                Discover anime, manga, manhwa, and more. Track your progress and join the community.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/dashboard">
                    <button style={{ padding: '1rem 2rem', fontSize: '1.1rem', cursor: 'pointer' }}>
                        Browse Content
                    </button>
                </Link>
                <Link to="/register">
                    <button style={{ padding: '1rem 2rem', fontSize: '1.1rem', cursor: 'pointer' }}>
                        Get Started
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default LandingPage;