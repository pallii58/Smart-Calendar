export interface Event {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  priority: number; // 1-10
  notes: string;
  links: string; // comma-separated or single link
  user_id: string;
}