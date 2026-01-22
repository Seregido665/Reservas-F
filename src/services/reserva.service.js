import apiClient from "./baseService";

// SOLO EL ADMIN
export const createReservation = (reservationData) => {
  return apiClient.post("/reservations", reservationData);
};

// USER → solo las suyas
// ADMIN → todas
export const getReservations = () => {
  return apiClient.get("/reservations");
};

// Cancelar reserva
export const cancelReservation = (id) => {
  return apiClient.patch(`/reservations/${id}/cancel`);
};
