import { Link } from "react-router-dom";
import type { Article } from "../types";
import { CategoryLabels, LanguageLabels } from "../utils/labels";

type Props = {
  article: Article;
};

export default function ArticleCard({ article }: Props) {
  return (
    <Link
      to={`/articles/${article._id}`}
      className="block p-5 rounded-2xl bg-primary shadow-xl hover:bg-accent2/80"
    >
      <div className="flex flex-col h-full">
        <h2 className="font-bold text-white text-xl mb-3">{article.title}</h2>

        <p className="text-base text-gray-100 mb-4">{article.summary}</p>

        <div className="flex-1 flex items-end justify-between">
          <span className="text-sm text-gray-200">
            {LanguageLabels[article.language] || article.language}
          </span>
          <span className="text-sm text-gray-200">
            {CategoryLabels[article.category] || article.category}
          </span>
          <span className="text-xs text-gray-200">
            {new Date(article.created_at).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>
    </Link>
  );
}
