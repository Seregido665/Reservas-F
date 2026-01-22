import { useState } from "react";
import { createReservation } from "../services/reserva.service";
import "./styles/SpaceCard.css";

const SpaceCard = ({ space, user }) => {
  const [date, setDate] = useState("");
  const [startHour, setStartHour] = useState("");
  const [endHour, setEndHour] = useState("");
  const [message, setMessage] = useState("");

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

    // ✅ NO envíes user, viene del token en el backend
    const reservationData = {
      space: space.id,  // ✅ Usa _id (MongoDB)
      date: new Date(date).toISOString(),
      startHour,
      endHour,
    };

    console.log("💡 Datos a enviar:", reservationData);

    try {
      const res = await createReservation(reservationData);
      console.log("✅ Reserva creada:", res.data);
      setMessage("¡Reserva realizada con éxito!");
      
      // Limpiar formulario
      setDate("");
      setStartHour("");
      setEndHour("");
      
    } catch (err) {
      console.error("❌ Error al crear reserva:", err);
      setMessage(err.response?.data?.message || "Error al crear la reserva");
    }
  };

  return (
    <div className="space-card">
      <h3>{space.name}</h3>
      <p>Tipo: {space.type}</p>
      <p>Capacidad: {space.capacity}</p>
      <p>Estado: {space.active ? "Activa" : "Inactiva"}</p>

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
    </div>
  );
};

export default SpaceCard;