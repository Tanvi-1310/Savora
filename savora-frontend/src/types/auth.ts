export type UserRole = "admin" | "customer" | "kitchen";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export type LoginResponse = AuthResponse;

export function getRedirectPathForRole(role?: UserRole): string {
  switch (role) {
    case "admin":
      return "/admin/dashboard";
    case "kitchen":
      return "/kitchen/dashboard";
    case "customer":
    default:
      return "/dashboard";
  }
}
