export interface MediaItem {
  id: string;
  type: 'photos' | 'videos';
  title: string;
  description?: string;
  imageUrl: string;
  date?: string;
  count?: string;
  duration?: string;
  category?: string;
  club?: string;
}

export interface PhotoAlbum extends MediaItem {
  type: 'photos';
  count: string;
  date: string;
}

export interface Video extends MediaItem {
  type: 'videos';
  duration: string;
  description: string;
}