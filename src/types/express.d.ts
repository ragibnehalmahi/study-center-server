declare namespace Express {
  interface Request {
    user?: {
      email: string;
      name: string;
      role: string;
    };
  }
}