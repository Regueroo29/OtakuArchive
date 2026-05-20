import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MainLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div>
            <nav style={{ padding: '1rem', background: '#1a1a2e', color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
                        OtakuArchive
                    </Link>
                    
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
                        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
                        
                        {user ? (
                            <>
                                <span>Hello, {user.username}</span>
                                <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
                                <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>
            
            <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
                {children}
            </main>
        </div>
    );
};

export default MainLayout;