import { ObjectId } from 'mongodb';

export type SubmissionStatus = 'pending' | 'evaluated' | 'late';

export interface ISubmission {
  _id?: ObjectId;
  assignmentId: string;
  assignmentTitle?: string;
  examineeEmail: string;
  examineeName: string;
  pdfLink: string;
  quickNote?: string;
  obtainedMarks?: number;
  feedback?: string;
  status: SubmissionStatus;
  submittedAt: Date;
  evaluatedAt?: Date;
  evaluatedBy?: string;
  isLate: boolean;
}

export interface ICreateSubmission {
  assignmentId: string;
  pdfLink: string;
  quickNote?: string;
}

export interface IEvaluateSubmission {
  obtainedMarks: number;
  feedback: string;
}