import { useContext, useEffect, useState } from "react";
import { getCategories } from "../api/articles";
import { updateSubscriptions } from "../api/auth";
import { AuthContext } from "../context/AuthContext";
import { CategoryLabels } from "../utils/labels";
import type { UserProfile } from "../types";

export default function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const [categories, setCategories] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories);
    if (user) {
      setSelected(user.subscribed_categories || []);
    }
    setLoading(false);
  }, [user]);

  const handleChange = (cat: string) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSave = async () => {
    await updateSubscriptions(selected);
    setUser({
      ...user,
      subscribed_categories: selected,
    } as UserProfile);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  if (!user) return <p>No has iniciado sesión</p>;
  if (loading) return <p>Cargando perfil...</p>;

  return (
    <div className="mx-auto min-h-screen p-3 bg-background justify-center relative">
      {showToast && (
        <div className="fixed right-6 z-50 bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
          <span className="font-semibold">
            ¡Suscripciones guardadas con éxito!
          </span>
        </div>
      )}
      <div className="mx-auto max-w-xl w-full bg-primary text-white p-4 sm:p-8 md:p-12 rounded-2xl shadow-lg mt-3">
        <h1 className="text-3xl font-bold mb-4 text-accent1">Perfil</h1>
        <div className="mb-6">
          <p className="mb-2 text-lg">
            <span className="font-semibold text-accent1">Usuario:</span>{" "}
            {user.username}
          </p>
          <p className="mb-2 text-lg">
            <span className="font-semibold text-accent1">Email:</span>{" "}
            {user.email}
          </p>
        </div>
        <h3 className="text-2xl font-semibold mb-3 text-accent1">
          Suscripciones
        </h3>
        <form className="space-y-2 mb-6">
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2 bg-background rounded-lg px-3 py-2"
            >
              <input
                type="checkbox"
                checked={selected.includes(cat)}
                onChange={() => handleChange(cat)}
                className="accent-accent1 w-5 h-5"
              />
              <span>{CategoryLabels[cat] || cat}</span>
            </label>
          ))}
          <button
            type="button"
            onClick={handleSave}
            className="bg-accent1 hover:bg-accent2 text-black font-semibold mt-3 px-6 py-2 rounded-lg shadow"
          >
            Guardar
          </button>
        </form>
      </div>
    </div>
  );
}
