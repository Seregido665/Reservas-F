// src/pages/Profile.jsx
import { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/authContext';
import { getMyReservations } from '../services/reserva.service'; // ← este es getMyReservations
import SpaceCard from '../components/SpaceCard';
import Navbar from '../components/navbar';
//import './styles/Profile.css'; // puedes crear este archivo si quieres estilos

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
      <header>
        <h1>Mi Perfil</h1>
        <p>Bienvenid@, {user.name || user.email}</p>
      </header>

      <section className="reservations-section">
        <h2>Mis Reservas</h2>

        {loading && <p>Cargando tus reservas...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && reservations.length === 0 && (
          <p>Aún no tienes ninguna reserva.</p>
        )}

        <div className="reservations-grid">
          {reservations.map((reservation) => (
            <SpaceCard
              key={reservation.id}
              space={reservation.space}           // el espacio populado
              reservation={reservation}           // pasamos la reserva completa
              isReservationView={true}            // activamos modo vista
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