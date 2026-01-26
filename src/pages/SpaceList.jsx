import { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/authContext';
import SpaceCard from '../components/SpaceCard';
import Navbar from '../components/navbar';
import './styles/SpaceList.css';
import '../components/styles/SpaceCard.css';
import { getSpaces } from '../services/space.service';

const SpaceList = () => {
  const { user } = useContext(AuthContext);
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const response = await getSpaces();
        console.log("✅ Espacios obtenidos:", response.data); // Debug
        setSpaces(response.data);
      } catch (err) {
        console.error("Error al obtener espacios:", err);
        setError("Error al cargar los espacios");
      } finally {
        setLoading(false);
      }
    };

    fetchSpaces();
  }, []);

  if (loading) return <div>Cargando espacios...</div>;
  if (error) return <div>{error}</div>;

  // solo la parte del return
return (
  <div className="page-container pt-5">
    <Navbar />

      <h2>Reserva un espacio.</h2>

    <div className="reserv pt-3">
      {loading ? (
        <div className="loading-message">Cargando espacios...</div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : (
        <div className="spaces-grid">
          {spaces.map(space => (
            <SpaceCard key={space.id} space={space} user={user} />
          ))}
        </div>
      )}
    </div>
  </div>
);
};

export default SpaceList;