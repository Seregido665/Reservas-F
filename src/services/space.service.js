import apiClient from "./baseService";

// Obtener todos los espacios (USER y ADMIN)
export const getSpaces = () => {
  return apiClient.get("/spaces");
};

// Obtener un espacio por ID
export const getSpaceById = (id) => {
  return apiClient.get(`/spaces/${id}`);
};

// Crear espacio (solo ADMIN → backend valida)
export const createSpace = (spaceData) => {
  return apiClient.post("/spaces", spaceData);
};

// Activar / desactivar espacio (ADMIN)
export const updateSpace = (id, data) => {
  return apiClient.patch(`/spaces/${id}`, data);
};
