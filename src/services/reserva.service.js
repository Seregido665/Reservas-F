// src/services/reserva.service.js
import apiClient from "./baseService";

// Crear reserva
export const createReservation = (reservationData) => {
  return apiClient.post("/reservations", reservationData);
};

// Obtener SOLO MIS reservas
export const getMyReservations = () => {
  return apiClient.get("/myReservations");
};

// Cancelar reserva (set CANCELLED)
export const cancelReservation = (id) => {
  return apiClient.patch(`/reservations/${id}/cancel`);
};

// Reactivar reserva (set PENDING)
export const reactivateReservation = (id) => {
  return apiClient.patch(`/reservations/${id}/reactivate`);
};

// Eliminar reserva permanentemente
export const deleteReservation = (id) => {
  return apiClient.delete(`/reservations/${id}`);
};