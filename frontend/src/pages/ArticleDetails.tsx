import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getArticle } from "../api/articles";
import type { Article } from "../types";
import { LanguageLabels, CategoryLabels } from "../utils/labels";

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (id) getArticle(id).then(setArticle);
  }, [id]);

  if (!article) return <p className="text-white">Cargando...</p>;

  return (
    <div className="mx-auto p-5 bg-background min-h-screen justify-center">
      <article className="mx-auto w-full max-w-5xl p-8 sm:p-10 md:p-12 bg-primary min-h-screen text-white shadow-lg rounded-4xl flex flex-col">
        <header className="mb-8 border-b pb-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            {article.title}
          </h1>
          <p className="text-base sm:text-xl text-gray-300 mb-2">
            {article.summary}
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-400">
            <span>
              <b>Categoría:</b>{" "}
              {CategoryLabels[article.category] || article.category}
            </span>
            <span>
              <b>Idioma:</b>{" "}
              {LanguageLabels[article.language] || article.language}
            </span>
            <span>
              <b>Generado:</b>{" "}
              {new Date(article.created_at).toLocaleDateString()}
            </span>
          </div>
        </header>
        <section className="text-white sm:text-xl max-w-none mb-8 leading-8">
          <pre className="whitespace-pre-wrap break-words font-sans">
            {article.body}
          </pre>
        </section>
        {article.urls && article.urls.length > 0 && (
          <footer className="mt-8 border-t pt-4">
            <h2 className="text-xl font-semibold mb-2">Fuentes</h2>
            <ul className="list-disc list-inside space-y-1">
              {article.urls.map((url, idx) => (
                <li key={idx}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent1 hover:underline break-all"
                  >
                    {url}
                  </a>
                </li>
              ))}
            </ul>
          </footer>
        )}
      </article>
    </div>
  );
}
