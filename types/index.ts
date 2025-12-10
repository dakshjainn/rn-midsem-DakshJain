export type NewsArticle = {
  title: string;
  description: string;
  image?: string;
  url: string;
  date: string;
  source?: string;
};

export type Alert = {
  id: string;
  title: string;
  description: string;
  level: 'info' | 'warning' | 'critical';
  time: string;
};
