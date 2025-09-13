export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'employe' | 'client';
  created_at: string;
  updated_at: string;
}
