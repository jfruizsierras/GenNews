import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  }

  return (
    <nav className="flex flex-row flex-nowrap items-center justify-between p-4 bg-primary text-white">
      <div className="flex-1">
        <Link to="/">Inicio</Link>
      </div>

      <div className="flex-1 flex lg:justify-center">
        <Link
          to="/"
          className="font-bold text-lg md:text-2xl lg:text-3xl text-accent1"
        >
          GenNews
        </Link>
      </div>

      <div className="flex-1 flex justify-end items-center space-x-4">
        {user ? (
          <>
            <Link to="/profile">Perfil</Link>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/register">Registrarse</Link>
          </>
        )}
      </div>
    </nav>
  );
}
