import { useEffect, useState } from "react";
import { getArticles, getCategories, getLanguages } from "../api/articles";
import type { Article, SearchFilters } from "../types";
import ArticleCard from "../components/ArticleCard";
import FiltersBar from "../components/FiltersBar";

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState<SearchFilters>({
    query: "",
    category: undefined,
    language: "es",
    start_date: undefined,
    end_date: undefined,
    limit: 12,
    skip: 0,
  });

  useEffect(() => {
    getCategories().then(setCategories);
    getLanguages().then(setLanguages);
  }, []);

  useEffect(() => {
    setLoading(true);
    getArticles(filters)
      .then(setArticles)
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="mx-auto p-6 bg-background min-h-screen justify-center">
      <FiltersBar
        filters={filters}
        setFilters={setFilters}
        categories={categories}
        languages={languages}
      />

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-accent1 mb-4"></div>
          <span className="text-white text-lg font-semibold">
            Cargando artículos...
          </span>
        </div>
      ) : articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <span className="text-white text-lg font-semibold">
            No se encontraron artículos.
          </span>
        </div>
      ) : (
        <div
          className="
      grid 
      grid-cols-1 
      sm:grid-cols-2 
      lg:grid-cols-3
      gap-6
      mt-7
    "
        >
          {articles.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      )}
      {!loading && (
        <div className="flex justify-center mt-8 gap-4">
          <button
            className={`px-4 py-2 rounded bg-accent1 hover:bg-accent2 text-black font-semibold ${
              (filters.skip ?? 0) === 0 && "opacity-50 cursor-not-allowed"
            }`}
            onClick={() =>
              setFilters((f) => ({
                ...f,
                skip: Math.max(0, (f.skip ?? 0) - (f.limit ?? 12)),
              }))
            }
            disabled={(filters.skip ?? 0) === 0}
          >
            Anterior
          </button>
          <span className="px-4 text-white font-semibold flex items-center">
            Página {Math.floor((filters.skip ?? 0) / (filters.limit ?? 12) + 1)}
          </span>
          <button
            className="px-4 py-2 rounded bg-accent1 hover:bg-accent2 text-black font-semibold"
            onClick={() =>
              setFilters((f) => ({
                ...f,
                skip: (f.skip ?? 0) + (f.limit ?? 12),
              }))
            }
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
