"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";

interface NewsArticle {
  title: string;
  description: string;
  link: string;
  image_url: string | null;
  pubDate: string;
  source_id: string;
}

export default function PakistanNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    axios
      .get(
        "https://newsdata.io/api/1/latest?apikey=pub_a4a63d17ff064b18bfc666dcefe4e557&q=pakistan%20new"
      )
      .then((response) => {
        setArticles(response.data.results || []);
      })
      .catch((error) => {
        console.error("Error fetching news data:", error);
      });
  }, []);

  return (
    <div className="bg-gray-100 py-8" id="news">
      <div className="max-w-[1230px] mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Latest News</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 ease-in-out p-[10px]"
            >
              {article.image_url && (
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-40 object-cover rounded-md"
                />
              )}
              <div className="mt-3">
                <h2 className="text-lg font-semibold mb-1">
                  {article.title.length > 80
                    ? article.title.slice(0, 77) + "..."
                    : article.title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">
                  {article.description
                    ? article.description.slice(0, 100) + "..."
                    : "No description available."}
                </p>
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm hover:underline"
                >
                  Read full article
                </a>
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(article.pubDate).toLocaleString()} —{" "}
                  {article.source_id}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
