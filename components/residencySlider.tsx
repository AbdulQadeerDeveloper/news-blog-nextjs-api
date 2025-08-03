"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image_url?: string;
  source_id: string;
}

const NewsSlider = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          "https://newsdata.io/api/1/latest?apikey=pub_a4a63d17ff064b18bfc666dcefe4e557&q=pakistan%20new"
        );
        setArticles(res.data.results || []);
      } catch (err) {
        console.error("Error fetching news:", err);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="max-w-[1100] mx-auto px-10 py-6" id="blog">
      <h2 className="text-2xl font-bold mb-4">Latest Features News</h2>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {articles.map((article, index) => (
          <div
            key={index}
            className="min-w-[300px] max-w-xs flex-shrink-0 border rounded-lg shadow-md bg-white"
          >
            {article.image_url && (
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold line-clamp-2">
                {article.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-3">
                {article.description}
              </p>
              <a
                href={article.link}
                target="_blank"
                className="text-blue-600 mt-2 inline-block text-sm font-medium"
              >
                Read more →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSlider;
