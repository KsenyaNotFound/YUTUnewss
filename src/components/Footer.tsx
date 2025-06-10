import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img
                  src="/image.png"
                  alt="ЮУТУ Логотип"
                  className="w-full h-full object-contain filter brightness-0 invert"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold">ЮУТУ Новости</h3>
                <p className="text-sm text-gray-400">Официальный портал</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Официальный новостной портал Южно-Уральского технологического университета. 
              Актуальные новости образования, науки, спорта и культуры.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#2a5c5d] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#2a5c5d] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#2a5c5d] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#2a5c5d] transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Быстрые ссылки</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Главная</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Все новости</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">События</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">О проекте</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Контакты</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Категории</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Образование</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Наука</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Спорт</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Культура</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Студенческие проекты</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Контакты</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-[#2a5c5d] flex-shrink-0" />
                <span className="text-gray-300">г. Челябинск, ул. Университетская, 1</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-[#2a5c5d] flex-shrink-0" />
                <a href="tel:+73511234567" className="text-gray-300 hover:text-white transition-colors">
                  +7 (351) 123-45-67
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-[#2a5c5d] flex-shrink-0" />
                <a href="mailto:news@yuutu.ru" className="text-gray-300 hover:text-white transition-colors">
                  news@yuutu.ru
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 Южно-Уральский технологический университет. Все права защищены.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Правила использования
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Карта сайта
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;