import { Link } from 'react-router-dom';
import '../pages/styles/navbar.css'


const Navbar = () => {
  return (
    <div>
        <nav className="navbar">
            <Link to={`/`} className="nav-link home">
                HOME
            </Link>
            <Link to={`/spaceList`} className="nav-link">
                Reservar
            </Link>
            <Link to={`/profile`} className="nav-link">
                Perfil
            </Link>
        </nav>

    </div>
  );
};

export default Navbar;