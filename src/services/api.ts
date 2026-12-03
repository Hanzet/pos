import axios, { isAxiosError } from "axios";

// La URL base se define en el archivo .env como VITE_API_URL.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Toma el mensaje que devuelve el backend en el cuerpo de la respuesta de error.
export const getApiErrorMessage = (error: unknown): string => {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (Array.isArray(message)) {
      return message.join(". ");
    }

    if (typeof message === "string" && message) {
      return message;
    }
  }

  return "Ocurrió un error inesperado. Intenta de nuevo.";
};
