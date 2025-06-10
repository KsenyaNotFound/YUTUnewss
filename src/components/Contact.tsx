import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

interface ContactProps {
  onBack?: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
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
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">Контакты</h1>
            <p className="text-xl text-white/90">
              Свяжитесь с редакцией новостного портала ЮУТУ
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 p-8">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Как с нами связаться
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Мы всегда рады получить от вас новости, предложения о публикациях 
                  или обратную связь. Выберите удобный способ связи.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-[#2a5c5d]/5 rounded-xl">
                  <div className="w-12 h-12 bg-[#2a5c5d] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Электронная почта</h3>
                    <p className="text-gray-600 text-sm mb-2">Отправьте нам письмо</p>
                    <a href="mailto:news@yuutu.ru" className="text-[#2a5c5d] hover:text-[#1e4a4b] font-medium">
                      news@yuutu.ru
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-[#2a5c5d]/5 rounded-xl">
                  <div className="w-12 h-12 bg-[#2a5c5d] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Телефон</h3>
                    <p className="text-gray-600 text-sm mb-2">Позвоните в рабочее время</p>
                    <a href="tel:+73511234567" className="text-[#2a5c5d] hover:text-[#1e4a4b] font-medium">
                      +7 (351) 123-45-67
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-[#2a5c5d]/5 rounded-xl">
                  <div className="w-12 h-12 bg-[#2a5c5d] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Адрес</h3>
                    <p className="text-gray-600 text-sm mb-2">Посетите нас лично</p>
                    <p className="text-[#2a5c5d] font-medium">
                      г. Челябинск, ул. Университетская, 1<br />
                      Главный корпус, каб. 205
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-[#2a5c5d]/5 rounded-xl">
                  <div className="w-12 h-12 bg-[#2a5c5d] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Время работы</h3>
                    <p className="text-gray-600 text-sm mb-2">Редакция работает:</p>
                    <p className="text-[#2a5c5d] font-medium">
                      Пн-Пт: 9:00 - 18:00<br />
                      Сб-Вс: выходной
                    </p>
                  </div>
                </div>
              </div>

              {/* Team */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Команда редакции</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-900">Иванова Анна Петровна</p>
                    <p className="text-sm text-gray-600">Главный редактор</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Петров Михаил Сергеевич</p>
                    <p className="text-sm text-gray-600">Ответственный редактор</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Сидорова Елена Владимировна</p>
                    <p className="text-sm text-gray-600">Корреспондент</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Напишите нам
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2a5c5d] focus:border-transparent transition-all"
                      placeholder="Введите ваше имя"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2a5c5d] focus:border-transparent transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Тема сообщения *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2a5c5d] focus:border-transparent transition-all"
                  >
                    <option value="">Выберите тему</option>
                    <option value="news">Предложить новость</option>
                    <option value="feedback">Обратная связь</option>
                    <option value="cooperation">Сотрудничество</option>
                    <option value="technical">Техническая поддержка</option>
                    <option value="other">Другое</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Сообщение *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2a5c5d] focus:border-transparent transition-all resize-vertical"
                    placeholder="Напишите ваше сообщение..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#2a5c5d] to-[#1e4a4b] hover:from-[#1e4a4b] hover:to-[#2a5c5d] text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Send size={18} />
                  <span>Отправить сообщение</span>
                </button>
              </form>

              <div className="mt-6 p-4 bg-[#2a5c5d]/5 rounded-lg">
                <p className="text-sm text-[#2a5c5d]">
                  <strong>Обращаем внимание:</strong> Мы отвечаем на все сообщения в течение 1-2 рабочих дней. 
                  Для срочных вопросов рекомендуем звонить по телефону.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;