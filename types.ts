export interface TimelineEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  description: string;
  location: string;
  iconType: 'music' | 'ring' | 'fire' | 'dinner' | 'car' | 'hand';
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  size: 'small' | 'large' | 'tall';
}
