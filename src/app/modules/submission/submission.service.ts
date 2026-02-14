import { ObjectId } from 'mongodb';
import { QueryBuilder } from '../../utils/QueryBuilder';
import { submissionSearchableFields } from './submission.constant';
import { ISubmission, ICreateSubmission, IEvaluateSubmission } from './submission.interface';
import { getSubmissionCollection } from './submission.model';
import { getAssignmentCollection } from '../assignment/assignment.model';

const createSubmission = async (payload: ICreateSubmission, examineeEmail: string, examineeName: string) => {
  const submissionCollection = getSubmissionCollection();
  const assignmentCollection = getAssignmentCollection();

  // Check if assignment exists
  const assignment = await assignmentCollection.findOne({
    _id: new ObjectId(payload.assignmentId),
    isActive: true,
  });

  if (!assignment) {
    throw new Error('Assignment not found');
  }

  // Check if already submitted
  const existingSubmission = await submissionCollection.findOne({
    assignmentId: payload.assignmentId,
    examineeEmail,
  });

  if (existingSubmission) {
    throw new Error('You have already submitted this assignment');
  }

  // Check if assignment is late
  const isLate = new Date() > new Date(assignment.dueDate);

  const submissionData: ISubmission = {
    ...payload,
    assignmentTitle: assignment.title,
    examineeEmail,
    examineeName,
    status: isLate ? 'late' : 'pending',
    submittedAt: new Date(),
    isLate,
  };

  const result = await submissionCollection.insertOne(submissionData);

  // Update assignment submission count
  await assignmentCollection.updateOne(
    { _id: new ObjectId(payload.assignmentId) },
    { $inc: { totalSubmissions: 1 } }
  );

  return { id: result.insertedId, ...submissionData };
};

const getAllSubmissions = async (query: Record<string, string>, userRole: string, userEmail: string) => {
  const submissionCollection = getSubmissionCollection();

  // Teachers/Admins can see all, students can only see their own
  if (userRole !== 'admin' && userRole !== 'teacher') {
    query.examineeEmail = userEmail;
  }

  const queryBuilder = new QueryBuilder(submissionCollection, query);

  const data = await queryBuilder
    .search(submissionSearchableFields)
    .filter()
    .sort()
    .fields()
    .paginate()
    .build();

  const meta = await queryBuilder.getMeta();

  return { data, meta };
};

const getPendingSubmissions = async (query: Record<string, string>) => {
  const submissionCollection = getSubmissionCollection();

  query.status = 'pending';

  const queryBuilder = new QueryBuilder(submissionCollection, query);

  const data = await queryBuilder
    .search(submissionSearchableFields)
    .filter()
    .sort()
    .fields()
    .paginate()
    .build();

  const meta = await queryBuilder.getMeta();

  return { data, meta };
};

const evaluateSubmission = async (id: string, payload: IEvaluateSubmission, evaluatorEmail: string) => {
  if (!ObjectId.isValid(id)) {
    throw new Error('Invalid submission ID format');
  }

  const submissionCollection = getSubmissionCollection();

  const submission = await submissionCollection.findOne({
    _id: new ObjectId(id),
  });

  if (!submission) {
    throw new Error('Submission not found');
  }

  if (submission.status === 'evaluated') {
    throw new Error('Submission already evaluated');
  }

  const updateData = {
    $set: {
      ...payload,
      status: 'evaluated' as const,
      evaluatedAt: new Date(),
      evaluatedBy: evaluatorEmail,
    },
  };

  const result = await submissionCollection.updateOne(
    { _id: new ObjectId(id) },
    updateData
  );

  // Update assignment average score
  const assignmentCollection = getAssignmentCollection();
  const allSubmissions = await submissionCollection
    .find({
      assignmentId: submission.assignmentId,
      status: 'evaluated',
      obtainedMarks: { $exists: true },
    })
    .toArray();

  const averageScore = allSubmissions.length > 0
    ? allSubmissions.reduce((acc, s) => acc + (s.obtainedMarks || 0), 0) / allSubmissions.length
    : 0;

  await assignmentCollection.updateOne(
    { _id: new ObjectId(submission.assignmentId) },
    { $set: { averageScore } }
  );

  return { modified: result.modifiedCount > 0 };
};

const getUserSubmissions = async (email: string, query: Record<string, string>) => {
  const submissionCollection = getSubmissionCollection();

  query.examineeEmail = email;

  const queryBuilder = new QueryBuilder(submissionCollection, query);

  const data = await queryBuilder
    .search(submissionSearchableFields)
    .filter()
    .sort()
    .fields()
    .paginate()
    .build();

  const meta = await queryBuilder.getMeta();

  return { data, meta };
};

export const SubmissionService = {
  createSubmission,
  getAllSubmissions,
  getPendingSubmissions,
  evaluateSubmission,
  getUserSubmissions,
};