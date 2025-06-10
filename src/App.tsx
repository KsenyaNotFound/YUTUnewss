import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import NewsSection from './components/NewsSection';
import EventsSection from './components/EventsSection';
import Footer from './components/Footer';
import NewsDetail from './components/NewsDetail';
import About from './components/About';
import Contact from './components/Contact';
import { NewsItem } from './types/news';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleNewsClick = (news: NewsItem) => {
    setSelectedNews(news);
    setCurrentPage('news-detail');
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'news-detail':
        return selectedNews ? (
          <NewsDetail 
            news={selectedNews} 
            onBack={() => setCurrentPage('home')} 
          />
        ) : null;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero />
            <NewsSection 
              onNewsClick={handleNewsClick}
              selectedCategory={selectedCategory}
            />
            <EventsSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onCategoryChange={handleCategoryChange}
        selectedCategory={selectedCategory}
      />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;