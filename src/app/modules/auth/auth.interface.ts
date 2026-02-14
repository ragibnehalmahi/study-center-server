export interface IJwtPayload {
  email: string;
  name: string;
  role: string;
}

export interface ILoginResponse {
  token: string;
  user: {
    email: string;
    name: string;
    role: string;
  };
}