import { useContext, useState } from "react";
import { getProfile, register } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import type { ApiError } from "../types";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>("");
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError("Por favor, completa todos los campos.");
      return;
    }
    try {
      await register(username, email, password);
      const profile = await getProfile();
      setUser(profile);
      navigate("/");
    } catch (err) {
      const error = err as ApiError;
      if (error?.response?.data?.detail) {
        setError(error.response.data.detail);
      } else {
        setError("Error al registrar. Intenta de nuevo.");
      }
    }
  }

  return (
    <div className="mx-auto min-h-screen p-3 bg-background justify-center">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-xl w-full bg-primary text-white p-4 sm:p-8 md:p-10 rounded-2xl shadow-lg mt-6"
      >
        <h1 className="text-3xl font-bold mb-9 text-accent1 text-center">
          Registro
        </h1>
        <div className="mb-4">
          <input
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            placeholder="Usuario"
            className="w-full px-4 py-2 rounded-lg bg-background placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent1 mb-3"
          />
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="Email"
            className="w-full px-4 py-2 rounded-lg bg-background placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent1 mb-3"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Contraseña"
            className="w-full px-4 py-2 rounded-lg bg-background placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent1 mb-3"
          />
        </div>
        <button
          type="submit"
          className="bg-accent1 hover:bg-accent2 text-black font-semibold w-full px-6 py-2 rounded-lg shadow mt-4"
        >
          Registrarse
        </button>
        {error && (
          <div className="mt-4 text-center">
            <span className="text-red-400 font-semibold">{error}</span>
          </div>
        )}
        <div className="mt-4 text-center">
          <a href="/login" className="text-accent1 hover:underline text-sm">
            ¿Ya tienes cuenta? Inicia sesión
          </a>
        </div>
      </form>
    </div>
  );
}
