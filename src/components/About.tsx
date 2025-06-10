import React from 'react';
import { ArrowLeft, Target, Users, Award, BookOpen } from 'lucide-react';

interface AboutProps {
  onBack?: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-[#2a5c5d] hover:text-[#1e4a4b] font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Назад</span>
          </button>
        )}

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#2a5c5d] to-[#1e4a4b] text-white p-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">О проекте</h1>
            <p className="text-xl text-white/90">
              Официальный новостной портал Южно-Уральского технологического университета
            </p>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Новостной портал ЮУТУ создан для информирования студентов, преподавателей, 
                сотрудников университета и широкой общественности о важных событиях, 
                достижениях и инициативах нашего учебного заведения.
              </p>
              
              <p className="text-gray-600 leading-relaxed mb-8">
                Мы стремимся предоставлять актуальную, достоверную и интересную информацию 
                о жизни университета, научных исследованиях, студенческих проектах, 
                культурных и спортивных мероприятиях.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2a5c5d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="text-[#2a5c5d]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Наша миссия</h3>
                <p className="text-gray-600 text-sm">
                  Информировать о достижениях и событиях университета
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#2a5c5d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-[#2a5c5d]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Наша аудитория</h3>
                <p className="text-gray-600 text-sm">
                  Студенты, преподаватели и сотрудники ЮУТУ
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#2a5c5d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-[#2a5c5d]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Наши ценности</h3>
                <p className="text-gray-600 text-sm">
                  Достоверность, актуальность и профессионализм
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#2a5c5d]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-[#2a5c5d]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Наш контент</h3>
                <p className="text-gray-600 text-sm">
                  Новости образования, науки, спорта и культуры
                </p>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-gradient-to-r from-[#2a5c5d]/5 to-white/50 rounded-2xl p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
                Статистика портала
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2a5c5d] mb-2">500+</div>
                  <div className="text-gray-600">Новостей опубликовано</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2a5c5d] mb-2">50K+</div>
                  <div className="text-gray-600">Ежемесячных читателей</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2a5c5d] mb-2">100+</div>
                  <div className="text-gray-600">Мероприятий освещено</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2a5c5d] mb-2">24/7</div>
                  <div className="text-gray-600">Доступность портала</div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Контакты редакции</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Главный редактор</h3>
                  <p className="text-gray-600 mb-4">Иванова Анна Петровна</p>
                  <p className="text-gray-600">📧 editor@yuutu.ru</p>
                  <p className="text-gray-600">📞 +7 (351) 123-45-67</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Техническая поддержка</h3>
                  <p className="text-gray-600 mb-4">Отдел информационных технологий</p>
                  <p className="text-gray-600">📧 support@yuutu.ru</p>
                  <p className="text-gray-600">📞 +7 (351) 123-45-68</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;