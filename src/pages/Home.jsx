import { Link } from 'react-router-dom';
import './styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
        <h1 className="home-title mb-2">Fullstack:   Operaciones CRUD App</h1>
          <h3>JS + MongoDB + Express + Postman + React + Node.js</h3>
       
        <p className="home-description mb-5 pt-3">
          En esta aplicación de reservas podrás registrarte como usuario o administrador,
          crear y gestionar espacios, reservarlos, y consultar tu perfil. Todo el flujo de backend y frontend
          integrado para poner a prueba las operaciones CRUD y la gestión de roles.
        </p>

        <div className="home-buttons">
          <Link to="/register" className="btn-reg">Registrarse</Link>
          <Link to="/login" className="btn-log">Iniciar sesión</Link>
        </div>
    </div>
  );
};

export default Home;
