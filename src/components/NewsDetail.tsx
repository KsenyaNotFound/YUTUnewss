import React from 'react';
import { ArrowLeft, Calendar, User, Share2, Bookmark, Eye } from 'lucide-react';
import { NewsItem } from '../types/news';

interface NewsDetailProps {
  news: NewsItem;
  onBack: () => void;
}

const NewsDetail: React.FC<NewsDetailProps> = ({ news, onBack }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getCategoryName = (category: string) => {
    const categories = {
      education: 'Образование',
      science: 'Наука',
      sports: 'Спорт',
      culture: 'Культура',
      students: 'Студенческие проекты'
    };
    return categories[category as keyof typeof categories] || category;
  };

  const getCategoryColor = (category: string) => {
    return 'bg-[#2a5c5d]/10 text-[#2a5c5d]';
  };

  return (
    <article className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Navigation */}
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-[#2a5c5d] hover:text-[#1e4a4b] font-medium mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Назад к новостям</span>
        </button>

        {/* Article Header */}
        <header className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(news.category)}`}>
                {getCategoryName(news.category)}
              </span>
              {news.featured && (
                <span className="bg-[#2a5c5d] text-white px-3 py-1 rounded-full text-sm font-medium">
                  Важно
                </span>
              )}
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
              {news.title}
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              {news.excerpt}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Calendar size={16} />
                <span>{formatDate(news.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User size={16} />
                <span>{news.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye size={16} />
                <span>1,234 просмотра</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-1 text-gray-600 hover:text-[#2a5c5d] transition-colors">
                <Bookmark size={18} />
                <span className="hidden sm:inline">Сохранить</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-600 hover:text-[#2a5c5d] transition-colors">
                <Share2 size={18} />
                <span className="hidden sm:inline">Поделиться</span>
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-lg">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed text-lg space-y-6">
              {news.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
              Теги
            </h3>
            <div className="flex flex-wrap gap-2">
              {news.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm cursor-pointer transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Похожие новости</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Placeholder for related articles */}
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="h-32 bg-gray-200 rounded-lg mb-4"></div>
              <h3 className="font-semibold text-gray-900 mb-2">Связанная новость 1</h3>
              <p className="text-sm text-gray-600">Краткое описание связанной новости...</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="h-32 bg-gray-200 rounded-lg mb-4"></div>
              <h3 className="font-semibold text-gray-900 mb-2">Связанная новость 2</h3>
              <p className="text-sm text-gray-600">Краткое описание связанной новости...</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default NewsDetail;