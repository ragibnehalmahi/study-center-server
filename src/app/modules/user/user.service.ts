import { ObjectId } from 'mongodb';
import { getUserCollection } from './user.model';
import { IUser, UserRole } from './user.interface';

const getAllUsers = async (query: Record<string, string>) => {
  const userCollection = getUserCollection();

  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;
  const role = query.role as UserRole;
  const search = query.search || '';

  const filter: any = { isActive: true };
  if (role) filter.role = role;
  if (search) {
    filter.$or = [
      { email: { $regex: search, $options: 'i' } },
      { displayName: { $regex: search, $options: 'i' } },
    ];
  }

  const [users, total] = await Promise.all([
    userCollection.find(filter).skip(skip).limit(limit).toArray(),
    userCollection.countDocuments(filter),
  ]);

  const totalPage = Math.ceil(total / limit);

  return {
    data: users,
    meta: {
      page,
      limit,
      total,
      totalPage,
    },
  };
};

const getSingleUser = async (email: string) => {
  const userCollection = getUserCollection();

  const user = await userCollection.findOne({ email, isActive: true });

  if (!user) {
    throw new Error('User not found');
  }

  return { data: user };
};

const updateUserRole = async (email: string, role: UserRole, requesterEmail: string) => {
  const userCollection = getUserCollection();

  // Check if requester is admin
  const requester = await userCollection.findOne({ email: requesterEmail });
  if (!requester || requester.role !== 'admin') {
    throw new Error('Only admins can update user roles');
  }

  const result = await userCollection.updateOne(
    { email },
    {
      $set: {
        role,
        updatedAt: new Date(),
      },
    }
  );

  if (result.matchedCount === 0) {
    throw new Error('User not found');
  }

  return { modified: result.modifiedCount > 0 };
};

const deleteUser = async (email: string, requesterEmail: string) => {
  const userCollection = getUserCollection();

  // Check if requester is admin
  const requester = await userCollection.findOne({ email: requesterEmail });
  if (!requester || requester.role !== 'admin') {
    throw new Error('Only admins can delete users');
  }

  // Soft delete
  const result = await userCollection.updateOne(
    { email },
    {
      $set: {
        isActive: false,
        updatedAt: new Date(),
      },
    }
  );

  if (result.matchedCount === 0) {
    throw new Error('User not found');
  }

  return { deleted: result.modifiedCount > 0 };
};

export const UserService = {
  getAllUsers,
  getSingleUser,
  updateUserRole,
  deleteUser,
};