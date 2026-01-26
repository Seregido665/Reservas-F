import { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/authContext';
import { getMyReservations } from '../services/reserva.service'; 
import SpaceCard from '../components/SpaceCard';
import Navbar from '../components/navbar';
import './styles/Profile.css';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;

    const fetchReservations = async () => {
      try {
        const response = await getMyReservations(); // llama a /reservations/me
        console.log("Reservas del usuario:", response.data);
        setReservations(response.data);
      } catch (err) {
        console.error("Error al cargar reservas:", err);
        setError("No se pudieron cargar tus reservas");
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [user]);

  const handleCancelSuccess = (cancelledId) => {
    setReservations(prev =>
        prev.map(res =>
        res.id === cancelledId
            ? { ...res, status: "CANCELLED" }
            : res
        )
    );
  };

  const handleReactivateSuccess = (id) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: "PENDING" } : r));
  };

  const handleDeleteSuccess = (id) => {
    setReservations(prev => prev.filter(r => r.id !== id));  // Remueve de la lista
  };

  if (!user) {
    return <div>Debes iniciar sesión para ver tu perfil.</div>;
  }

  return (
  <div className="profile-page">
    <Navbar />
    <section className="reservations-section pt-5">
      <h2 className="pt-4">Mis Reservas</h2>

      {loading && <div className="loading-message">Cargando tus reservas...</div>}
      {error && <div className="error-message">{error}</div>}

      {!loading && !error && reservations.length === 0 && (
        <div className="no-reservations">
          Aún no tienes ninguna reserva.<br />
          ¡Explora los espacios y reserva tu próximo turno!
        </div>
      )}

      <div className="reservations-grid">
        {reservations.map((reservation) => (
          <SpaceCard
            key={reservation.id}
            space={reservation.space}
            reservation={reservation}
            isReservationView={true}
            user={user}
            onCancelSuccess={handleCancelSuccess}
            onReactivateSuccess={handleReactivateSuccess}
            onDeleteSuccess={handleDeleteSuccess}
          />
        ))}
      </div>
    </section>
  </div>
);
};

export default Profile;