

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
    Avatar: string;
    Bio: string;
}
export interface AuthResponseDTO {
  Id: string;
  Token: string;
  Email: string;
  FirstName: string;
  LastName: string;
  Avatar: string;
  Role: string;
  Bio: string;
}

export interface LoginResponseDTO extends AuthResponseDTO {}

export interface RegisterResponseDTO extends AuthResponseDTO {
  CreatedAt: string;
}

