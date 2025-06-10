export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: 'education' | 'science' | 'sports' | 'culture' | 'students';
  date: string;
  image: string;
  author: string;
  tags: string[];
  featured: boolean;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: string;
}