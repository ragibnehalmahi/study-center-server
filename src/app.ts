import express, { Application, Request, Response } from 'express';

const app: Application = express();

// Middleware to parse JSON
app.use(express.json());

// Sample Route
app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to the TypeScript Backend!');
});

export default app;