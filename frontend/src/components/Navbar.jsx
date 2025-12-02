import { Link, useNavigate } from 'react-router-dom';

// 1. IMPORTA TU LOGO AQUÍ (Ajusta la ruta según dónde guardaste la imagen)
import logoImg from '../assets/logos/signyta.svg'; 


function Navbar() {
    const navigate = useNavigate();
    const storedUser = localStorage.getItem('chatUser');
    const user = storedUser ? JSON.parse(storedUser) : null;

    const handleLogout = () => {
        localStorage.removeItem('chatUser');
        navigate('/login');
        window.location.reload();
    };

    return (
        <nav style={styles.nav}>
            {/* 2. REEMPLAZA EL TEXTO POR LA IMAGEN */}
            {/* Es buena práctica envolver el logo en un Link al inicio */}
            <Link to="/" style={styles.logoLink}>
                <img src={logoImg} alt="SignyApp Logo" style={styles.logoImage} />
            </Link>
            
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Inicio</Link>
                <Link to="/chat" style={styles.link}>Chat</Link>
                
                {user ? (
                    <div style={styles.userSection}>
                      <Link to="/lessons" style={styles.link}>Lecciones</Link>
                        <Link to="/profile" style={styles.profileLink}>
                            {user.profilePic ? (
                                <img src={user.profilePic} alt="Yo" style={styles.miniAvatar} />
                            ) : (
                                <div style={styles.miniPlaceholder}>{user.username.charAt(0).toUpperCase()}</div>
                            )}
                            <span>{user.username}</span>
                        </Link>
                        
                        <button onClick={handleLogout} style={styles.logoutBtn}>Salir</button>
                    </div>
                ) : (
                    <>
                        <Link to="/login" style={styles.link}>Login</Link>
                        <Link to="/register" style={styles.link}>Registro</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

const styles = {
    // CAMBIO A AZUL OSCURO (NAVY INDIGO)
    nav: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        padding: '10px 30px', 
        background: '#2a3a65', 
        color: 'white', 
        alignItems: 'center' 
    },
    
    // ESTILOS DEL LOGO
    logoLink: {
        display: 'flex',
        alignItems: 'center',
        textDecoration: 'none'
    },
    logoImage: { 
        height: '50px',
        width: 'auto',
        objectFit: 'contain' 
    },

    links: { display: 'flex', gap: '20px', alignItems: 'center' },
    link: { color: 'white', textDecoration: 'none', fontSize: '1rem' },
    userSection: { display: 'flex', alignItems: 'center', gap: '15px' },
    profileLink: { display: 'flex', alignItems: 'center', gap: '10px', color: 'white', textDecoration: 'none', cursor: 'pointer' },
    miniAvatar: { width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover', border: '2px solid white' },
    // CAMBIO DE COLOR DEL PLACEHOLDER A UN TONO AZULADO OSCURO
    miniPlaceholder: { 
        width: '35px', 
        height: '35px', 
        borderRadius: '50%', 
        background: '#5691f8', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        fontWeight: 'bold' 
    },
    // SE MANTIENE ROJO POR SER UNA ACCIÓN DE SALIDA
    logoutBtn: { 
        padding: '5px 10px', 
        background: 'red', 
        color: 'white', 
        border: 'none', 
        borderRadius: '4px', 
        cursor: 'pointer' 
    }
};

export default Navbar;