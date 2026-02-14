import { db } from '../../config/db';

export const getSubmissionCollection = () => {
  return db.getCollection('submissions');
};

export const initSubmissionCollection = async () => {
  const collection = getSubmissionCollection();

  await collection.createIndex({ assignmentId: 1 });
  await collection.createIndex({ examineeEmail: 1 });
  await collection.createIndex({ status: 1 });
  await collection.createIndex({ submittedAt: -1 });

  console.log('✅ Submission collection initialized');
};