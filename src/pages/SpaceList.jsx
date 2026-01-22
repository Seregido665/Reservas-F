import { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/authContext';
import SpaceCard from '../components/SpaceCard';
import Navbar from '../components/navbar';
import { getSpaces } from '../services/space.service';
import './styles/BookList.css';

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
        console.error("❌ Error al obtener espacios:", err);
        setError("Error al cargar los espacios");
      } finally {
        setLoading(false);
      }
    };

    fetchSpaces();
  }, []);

  if (loading) return <div>Cargando espacios...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <Navbar />
      <header>
        <h2>Lista de mesas</h2>
      </header>

      <div className="books-grid">
        {spaces.map(space => (
          <SpaceCard key={space.id} space={space} user={user} />
        ))}
      </div>
    </div>
  );
};

export default SpaceList;