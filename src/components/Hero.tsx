import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, User } from 'lucide-react';
import { newsData } from '../data/mockData';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredNews = newsData.filter(news => news.featured);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredNews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredNews.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredNews.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredNews.length) % featuredNews.length);
  };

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

  if (featuredNews.length === 0) return null;

  return (
    <section className="relative bg-gradient-to-r from-[#2a5c5d] to-[#1e4a4b] overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white space-y-6 z-10">
            <div className="inline-block">
              <span className="bg-white text-[#2a5c5d] px-3 py-1 rounded-full text-sm font-medium">
                Главные новости
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Новости и события
              <span className="block text-white/90">ЮУТУ</span>
            </h1>
            
            <p className="text-xl text-white/80 leading-relaxed">
              Будьте в курсе последних событий университета: научные достижения, 
              студенческие успехи, культурные мероприятия и важные объявления.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-[#2a5c5d] hover:bg-white/90 px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                Все новости
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-[#2a5c5d] px-6 py-3 rounded-lg font-medium transition-all duration-300">
                О проекте
              </button>
            </div>
          </div>

          {/* Featured News Slider */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="relative h-64 lg:h-80">
                <img
                  src={featuredNews[currentSlide].image}
                  alt={featuredNews[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {featuredNews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'bg-white' 
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <span className="bg-[#2a5c5d]/10 text-[#2a5c5d] px-2 py-1 rounded-md text-xs font-medium">
                    {getCategoryName(featuredNews[currentSlide].category)}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{formatDate(featuredNews[currentSlide].date)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User size={14} />
                    <span>{featuredNews[currentSlide].author}</span>
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {featuredNews[currentSlide].title}
                </h2>
                
                <p className="text-gray-600 leading-relaxed mb-4">
                  {featuredNews[currentSlide].excerpt}
                </p>
                
                <button className="text-[#2a5c5d] hover:text-[#1e4a4b] font-medium text-sm hover:underline transition-colors">
                  Читать полностью →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-white/10 to-transparent rounded-full transform -translate-x-24 translate-y-24"></div>
    </section>
  );
};

export default Hero;