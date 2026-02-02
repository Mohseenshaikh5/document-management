export interface Notification {
  id: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  created_at: string;
}

export interface NotificationsResponse {
  success: boolean;
  count: number;
  next: string | null;
  previous: string | null;
  results: Notification[];
}

export interface NotificationPayload {
  is_read: boolean;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  type: string;
}
