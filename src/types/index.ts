export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export interface DashboardData {
  id: number;
  title: string;
  value: number;
  description: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}