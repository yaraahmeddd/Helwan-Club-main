export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: 'achievements' | 'events' | 'announcements' | 'academy';
  date: string;
  timeAgo: string;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  label: string;
}