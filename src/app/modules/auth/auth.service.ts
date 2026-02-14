import jwt from 'jsonwebtoken';
import { db } from  '../../config/db';
import { IJwtPayload } from './auth.interface';

const login = async (email: string) => {
  const userCollection = db.getCollection('users');

  let user = await userCollection.findOne({ email });

  if (!user) {
    // Create new user if doesn't exist
    const newUser = {
      email,
      displayName: email.split('@')[0],
      role: 'student',
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
    };

    const result = await userCollection.insertOne(newUser);
    user = { ...newUser, _id: result.insertedId };
  }

  // Create JWT token
  const jwtPayload: IJwtPayload = {
    email: user.email,
    name: user.displayName,
    role: user.role,
  };

  const token = jwt.sign(
    jwtPayload,
    process.env.ACCESS_TOKEN_SECRET as string,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  return {
    token,
    user: {
      email: user.email,
      name: user.displayName,
      role: user.role,
    },
  };
};

export const AuthService = {
  login,
};