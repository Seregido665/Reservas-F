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
  onDeleteSuccess = () => {},    // ← Nueva prop para notificar eliminación
  onReactivateSuccess = () => {} // ← Nueva prop para notificar reactivación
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

    if (!window.confirm("¿Estás seguro de que quieres cancelar esta reserva?")) {
      return;
    }

    try {
      await cancelReservation(reservation.id);
      setMessage("Reserva cancelada con éxito");
      setIsCancelled(true);  // ← Actualiza estado local para mostrar botones nuevos
      onCancelSuccess(reservation.id);
    } catch (err) {
      console.error("Error completo al cancelar:", err);
      console.log("Response del backend:", err.response?.data);
      console.log("Status:", err.response?.status);
      
      let errorMsg = "Error al cancelar la reserva. Intenta de nuevo.";
      
      if (err.response) {
        if (err.response.status === 403) {
          errorMsg = "No tienes permiso para cancelar esta reserva (¿es tuya?)";
        } else if (err.response.status === 404) {
          errorMsg = "La reserva ya no existe o no se encontró";
        } else if (err.response.status === 400) {
          errorMsg = err.response.data?.message || "Datos inválidos";
        } else if (err.response.status >= 500) {
          errorMsg = "Error en el servidor. Contacta al soporte o intenta más tarde.";
        } else {
          errorMsg = err.response.data?.message || errorMsg;
        }
      }
      
      setMessage(errorMsg);
    }
  };

  const handleReactivate = async () => {
    if (!reservation?.id) return;

    try {
      await reactivateReservation(reservation.id);
      setMessage("Reserva reactivada con éxito");
      setIsCancelled(false);  // ← Vuelve al estado normal
      onReactivateSuccess(reservation.id);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error al reactivar la reserva");
    }
  };

  const handleDelete = async () => {
    if (!reservation?.id) return;

    if (!window.confirm("¿Estás seguro de que quieres eliminar esta reserva permanentemente?")) {
      return;
    }

    try {
      await deleteReservation(reservation.id);
      setMessage("Reserva eliminada con éxito");
      onDeleteSuccess(reservation.id);  // ← Notifica al padre para remover de la lista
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
      <h3>{space.name}</h3>
      <p>Tipo: {space.type}</p>
      <p>Capacidad: {space.capacity}</p>
      <p>Estado: {space.active ? "Activa" : "Inactiva"}</p>

      {isReservationView && reservation ? (
        // Modo VISTA (en perfil)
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
        // Modo CREAR RESERVA (en lista de espacios)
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