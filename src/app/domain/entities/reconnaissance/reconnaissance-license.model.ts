/** Reconnaissance license workflow (MOMS §3.2). */

export type ReconnaissanceApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'rejected';

export interface ReconnaissanceApplication {
  id: string;
  applicantName: string;
  companyName: string;
  email: string;
  targetRegion: string;
  proposedAreaHectares: number;
  mineralInterest: string;
  status: ReconnaissanceApplicationStatus;
  submittedAt: string | null;
  reviewedAt: string | null;
  reviewerNote: string | null;
}

export interface ReconnaissanceApplicationDraft {
  applicantName: string;
  companyName: string;
  email: string;
  targetRegion: string;
  proposedAreaHectares: number;
  mineralInterest: string;
}
