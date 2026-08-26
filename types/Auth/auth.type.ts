export interface LoginRequestDTO {
  Email: string;
  Password: string;
}

export interface RegisterRequestDTO {
  Email: string;
  Password: string;
  ConfirmPassword: string;
  FirstName: string;
  LastName: string;
  Role: string;
  Avatar?: File | null;
  Bio?: string;
}

export interface AuthResponseDTO {
  id: string;
  token: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;
  role: string;
  bio: string;
}

export type LoginResponseDTO = AuthResponseDTO;

export interface RegisterResponseDTO extends AuthResponseDTO {
  createdAt?: string;
}
