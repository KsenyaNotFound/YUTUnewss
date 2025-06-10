import React, { useState } from 'react';
import { Menu, X, Search, User, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

const Header: React.FC<HeaderProps> = ({ 
  currentPage, 
  onPageChange, 
  onCategoryChange, 
  selectedCategory 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const categories = [
    { key: 'all', label: 'Все новости' },
    { key: 'education', label: 'Образование' },
    { key: 'science', label: 'Наука' },
    { key: 'sports', label: 'Спорт' },
    { key: 'culture', label: 'Культура' },
    { key: 'students', label: 'Студенческие проекты' }
  ];

  const handleCategorySelect = (category: string) => {
    onCategoryChange(category);
    setIsCategoryOpen(false);
  };

  return (
    <header className="bg-white shadow-lg border-b-4 border-[#2a5c5d] sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-[#2a5c5d] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>📧 news@yuutu.ru</span>
            <span>📞 +7 (351) 123-45-67</span>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <User size={16} />
            <span>Вход в личный кабинет</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onPageChange('home')}
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src="/image.png"
                alt="ЮУТУ Логотип"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">ЮУТУ Новости</h1>
              <p className="text-sm text-gray-600">Официальный новостной портал</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => onPageChange('home')}
              className={`font-medium transition-colors ${
                currentPage === 'home' 
                  ? 'text-[#2a5c5d] border-b-2 border-[#2a5c5d] pb-1' 
                  : 'text-gray-700 hover:text-[#2a5c5d]'
              }`}
            >
              Главная
            </button>

            {/* Category Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center space-x-1 font-medium text-gray-700 hover:text-[#2a5c5d] transition-colors"
              >
                <span>Категории</span>
                <ChevronDown size={16} className={`transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isCategoryOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  {categories.map((category) => (
                    <button
                      key={category.key}
                      onClick={() => handleCategorySelect(category.key)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        selectedCategory === category.key
                          ? 'bg-[#2a5c5d]/10 text-[#2a5c5d] font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onPageChange('about')}
              className={`font-medium transition-colors ${
                currentPage === 'about' 
                  ? 'text-[#2a5c5d] border-b-2 border-[#2a5c5d] pb-1' 
                  : 'text-gray-700 hover:text-[#2a5c5d]'
              }`}
            >
              О проекте
            </button>
            <button
              onClick={() => onPageChange('contact')}
              className={`font-medium transition-colors ${
                currentPage === 'contact' 
                  ? 'text-[#2a5c5d] border-b-2 border-[#2a5c5d] pb-1' 
                  : 'text-gray-700 hover:text-[#2a5c5d]'
              }`}
            >
              Контакты
            </button>
          </nav>

          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Search size={18} className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Поиск новостей..."
                className="bg-transparent text-sm outline-none w-48"
              />
            </div>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 md:hidden">
              <Search size={18} className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Поиск новостей..."
                className="bg-transparent text-sm outline-none flex-1"
              />
            </div>
            
            <button
              onClick={() => {
                onPageChange('home');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-700 hover:text-[#2a5c5d] font-medium"
            >
              Главная
            </button>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Категории</p>
              {categories.map((category) => (
                <button
                  key={category.key}
                  onClick={() => {
                    handleCategorySelect(category.key);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left py-1 pl-4 text-sm transition-colors ${
                    selectedCategory === category.key
                      ? 'text-[#2a5c5d] font-medium'
                      : 'text-gray-600 hover:text-[#2a5c5d]'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => {
                onPageChange('about');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-700 hover:text-[#2a5c5d] font-medium"
            >
              О проекте
            </button>
            <button
              onClick={() => {
                onPageChange('contact');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-700 hover:text-[#2a5c5d] font-medium"
            >
              Контакты
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;