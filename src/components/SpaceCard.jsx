// src/components/SpaceCard.jsx
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { createReservation, cancelReservation, reactivateReservation, deleteReservation } from "../services/reserva.service"; // ← Añade reactivate y delete
import "./styles/SpaceCard.css";

const SpaceCard = ({ 
  space, 
  user, 
  reservation = null,
  isReservationView = false,
  onCancelSuccess = () => {},
  onDeleteSuccess = () => {},    
  onReactivateSuccess = () => {} 
}) => {
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [startHour, setStartHour] = useState("");
  const [endHour, setEndHour] = useState("");
  const [message, setMessage] = useState("");
  const [isCancelled, setIsCancelled] = useState(reservation?.status === "CANCELLED"); // ← Estado local para trackear si está cancelada

  const availableHours = [
    "12:00", "13:00", "14:00", "15:00", "16:00",
    "17:00", "18:00", "19:00", "20:00", "21:00"
  ];

  const handleReservation = async () => {
    if (!user) {
      setMessage("Debes iniciar sesión para reservar.");
      return;
    }

    if (!date || !startHour || !endHour) {
      setMessage("Selecciona fecha, hora inicio y hora fin.");
      return;
    }

    if (startHour >= endHour) {
      setMessage("La hora de fin debe ser posterior a la de inicio.");
      return;
    }

    const reservationData = {
      space: space.id,
      date: new Date(date).toISOString(),
      startHour,
      endHour,
    };

    try {
      await createReservation(reservationData);
      setMessage("¡Reserva realizada con éxito!");
      setDate("");
      setStartHour("");
      setEndHour("");
      navigate("/profile");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error al crear la reserva");
    }
  };

  const handleCancel = async () => {
    if (!reservation?.id) return;

    try {
      await cancelReservation(reservation.id);
      setMessage("Reserva cancelada con éxito");
      setIsCancelled(true);  
      onCancelSuccess(reservation.id);
    } catch (err) {
      setMessage(err);
    }
  };

  const handleReactivate = async () => {
    try {
      await reactivateReservation(reservation.id);
      setMessage("Reserva reactivada con éxito");
      setIsCancelled(false);  
      onReactivateSuccess(reservation.id);
    } catch (err) {
      setMessage(err.response?.data?.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar esta reserva permanentemente?")) {
      return;
    }

    try {
      await deleteReservation(reservation.id);
      setMessage("Reserva eliminada con éxito");
      onDeleteSuccess(reservation.id); 
    } catch (err) {
      setMessage(err.response?.data?.message || "Error al eliminar la reserva");
    }
  };

  // Si estamos en modo vista de reserva → usamos los datos de la reserva
  const displayDate = isReservationView && reservation 
    ? new Date(reservation.date).toLocaleDateString() 
    : null;

  const displayStart = isReservationView && reservation ? reservation.startHour : null;
  const displayEnd = isReservationView && reservation ? reservation.endHour : null;
  const displayStatus = isReservationView && reservation ? reservation.status : null;

  return (
    <div className="space-card">
      <h3>Tipo: {space.type}</h3>
      <p>Capacidad: {space.capacity}</p>
      <p>Estado: {space.active ? "Activa" : "Inactiva"}</p>

      {isReservationView && reservation ? (
        // --- EN PERFIL ---
        <div className="reservation-info">
          <p><strong>Fecha:</strong> {displayDate}</p>
          <p><strong>Horario:</strong> {displayStart} - {displayEnd}</p>
          <p><strong>Estado:</strong> {displayStatus}</p>
          
          {!isCancelled ? (
            <button 
              onClick={handleCancel}
              className={`cancel-button ${displayStatus === "CANCELLED" ? "disabled" : "active"}`}
              disabled={displayStatus === "CANCELLED"}
            >
              {displayStatus === "CANCELLED" ? "Cancelada" : "Cancelar reserva"}
            </button>
          ) : (
            <div className="post-cancel-buttons">
              <button 
                onClick={handleReactivate}
                className="reactivate-button"
              >
                Reactivar
              </button>
              <button 
                onClick={handleDelete}
                className="delete-button"
              >
                Eliminar
              </button>
            </div>
          )}
          
          {message && <p className={`reservation-message ${message.includes("éxito") ? "success" : "error"}`}>
            {message}
          </p>}
        </div>
      ) : (
        // --- VISTA RESERVAS ---
        <div className="reservation-form">
          <label>
            Fecha:
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </label>

          <label>
            Hora inicio:
            <select value={startHour} onChange={(e) => setStartHour(e.target.value)}>
              <option value="">--Selecciona--</option>
              {availableHours.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </label>

          <label>
            Hora fin:
            <select value={endHour} onChange={(e) => setEndHour(e.target.value)}>
              <option value="">--Selecciona--</option>
              {availableHours.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </label>

          <button onClick={handleReservation}>Reservar</button>
          {message && <p className="reservation-message">{message}</p>}
        </div>
      )}
    </div>
  );
};

export default SpaceCard;