import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { newsData } from '../data/mockData';
import { NewsItem } from '../types/news';

interface NewsSectionProps {
  onNewsClick: (news: NewsItem) => void;
  selectedCategory: string;
}

const NewsSection: React.FC<NewsSectionProps> = ({ onNewsClick, selectedCategory }) => {
  const filteredNews = selectedCategory === 'all' 
    ? newsData 
    : newsData.filter(news => news.category === selectedCategory);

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
    const colors = {
      education: 'bg-[#2a5c5d]/10 text-[#2a5c5d]',
      science: 'bg-[#2a5c5d]/10 text-[#2a5c5d]',
      sports: 'bg-[#2a5c5d]/10 text-[#2a5c5d]',
      culture: 'bg-[#2a5c5d]/10 text-[#2a5c5d]',
      students: 'bg-[#2a5c5d]/10 text-[#2a5c5d]'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {selectedCategory === 'all' ? 'Последние новости' : `Новости: ${getCategoryName(selectedCategory)}`}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Актуальная информация о жизни университета, достижениях студентов и научных открытиях
          </p>
        </div>

        {filteredNews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Новости в данной категории пока отсутствуют</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <article
                key={news.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1"
                onClick={() => onNewsClick(news)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(news.category)}`}>
                      {getCategoryName(news.category)}
                    </span>
                  </div>
                  {news.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-[#2a5c5d] text-white px-2 py-1 rounded-full text-xs font-medium">
                        Важно
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{formatDate(news.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{news.author}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-[#2a5c5d] transition-colors">
                    {news.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                    {news.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {news.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center text-[#2a5c5d] font-medium text-sm group-hover:text-[#1e4a4b] transition-colors">
                      <span>Читать</span>
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredNews.length > 6 && (
          <div className="text-center mt-12">
            <button className="bg-[#2a5c5d] hover:bg-[#1e4a4b] text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
              Загрузить еще новости
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsSection;