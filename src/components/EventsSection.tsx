import React from 'react';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { eventsData } from '../data/mockData';

const EventsSection: React.FC = () => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long'
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Предстоящие события
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Не пропустите важные мероприятия университета
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventsData.map((event) => (
            <div
              key={event.id}
              className="bg-gradient-to-br from-[#2a5c5d]/5 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-[#2a5c5d]/10"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-2 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#2a5c5d]">
                      {new Date(event.date).getDate()}
                    </div>
                    <div className="text-xs text-gray-600 uppercase">
                      {new Date(event.date).toLocaleDateString('ru-RU', { month: 'short' })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar size={16} className="mr-2 text-[#2a5c5d]" />
                    <span>{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock size={16} className="mr-2 text-[#2a5c5d]" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin size={16} className="mr-2 text-[#2a5c5d]" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-[#2a5c5d] transition-colors">
                  {event.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-4">
                  {event.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="bg-[#2a5c5d]/10 text-[#2a5c5d] px-3 py-1 rounded-full text-sm font-medium">
                    {event.category}
                  </span>
                  <div className="flex items-center text-[#2a5c5d] font-medium text-sm group-hover:text-[#1e4a4b] transition-colors">
                    <span>Подробнее</span>
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-[#2a5c5d] to-[#1e4a4b] hover:from-[#1e4a4b] hover:to-[#2a5c5d] text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
            Все события
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;