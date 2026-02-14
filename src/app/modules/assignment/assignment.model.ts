import { db } from "../../config/db";  
export const getAssignmentCollection = () => {
  return db.getCollection('assignments');
};

// Initialize collection with indexes
export const initAssignmentCollection = async () => {
  const collection = getAssignmentCollection();
  
  await collection.createIndex({ title: 'text' });
  await collection.createIndex({ level: 1 });
  await collection.createIndex({ createdBy: 1 });
  await collection.createIndex({ dueDate: 1 });
  await collection.createIndex({ createdAt: -1 });
  
  console.log('✅ Assignment collection initialized');
};