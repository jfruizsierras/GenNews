import { useEffect, useState } from "react";
import type { SearchFilters } from "../types";
import { CategoryLabels, LanguageLabels } from "../utils/labels";

type Props = {
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  categories: string[];
  languages: string[];
};

export default function FiltersBar({
  filters,
  setFilters,
  categories,
  languages,
}: Props) {
  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleClearFilters = () => {
    setFilters({
      query: "",
      category: undefined,
      language: "es",
      start_date: undefined,
      end_date: undefined,
      limit: filters.limit,
      skip: 0,
    });
  };

  const handleApplyFilters = () => {
    setFilters({ ...localFilters, skip: 0 });
  };

  return (
    <div className="flex flex-col xl:flex-row items-center justify-center gap-4 bg-primary p-6 rounded-xl shadow-lg mx-auto w-fit max-w-full">
      <div className="flex flex-col">
        <label htmlFor="query" className="text-white mb-1 font-semibold">
          Buscar
        </label>
        <input
          id="query"
          type="text"
          placeholder="Buscar en el contenido..."
          value={localFilters.query || ""}
          onChange={(e) =>
            setLocalFilters((f) => ({ ...f, query: e.target.value }))
          }
          className="bg-gray-700 text-white placeholder-gray-400 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="category" className="text-white mb-1 font-semibold">
          Categoría
        </label>
        <select
          id="category"
          value={localFilters.category || ""}
          onChange={(e) =>
            setLocalFilters((f) => ({
              ...f,
              category: e.target.value || undefined,
              skip: 0,
            }))
          }
          className="bg-gray-700 text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        >
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {CategoryLabels[c] || c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label htmlFor="language" className="text-white mb-1 font-semibold">
          Idioma
        </label>
        <select
          id="language"
          value={localFilters.language || ""}
          onChange={(e) =>
            setLocalFilters((f) => ({
              ...f,
              language: e.target.value || undefined,
              skip: 0,
            }))
          }
          className="bg-gray-700 text-white rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        >
          <option value="">Todos los idiomas</option>
          {languages.map((l) => (
            <option key={l} value={l}>
              {LanguageLabels[l] || l}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label htmlFor="start_date" className="text-white mb-1 font-semibold">
          Fecha inicio
        </label>
        <input
          id="start_date"
          type="date"
          value={localFilters.start_date || ""}
          onChange={(e) =>
            setLocalFilters((f) => ({
              ...f,
              start_date: e.target.value || undefined,
              skip: 0,
            }))
          }
          className="bg-gray-700 text-white rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="end_date" className="text-white mb-1 font-semibold">
          Fecha fin
        </label>
        <input
          id="end_date"
          type="date"
          value={localFilters.end_date || ""}
          onChange={(e) =>
            setLocalFilters((f) => ({
              ...f,
              end_date: e.target.value || undefined,
              skip: 0,
            }))
          }
          className="bg-gray-700 text-white rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        />
      </div>

      <div className="flex flex-row gap-2 w-full justify-center">
        <button
          onClick={handleApplyFilters}
          className="bg-accent1 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        >
          Aplicar
        </button>
        <button
          onClick={handleClearFilters}
          className="bg-red-800/80 text-white rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent1"
        >
          Borrar
        </button>
      </div>
    </div>
  );
}
