export type UserRole = 'student' | 'mentor' | 'parent' | 'hod' | 'gatekeeper' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
}

export type ApplicationStatus = 'pending_mentor' | 'pending_parent' | 'pending_hod' | 'approved' | 'rejected';

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  reason: string;
  status: ApplicationStatus;
  
  mentorId?: string;
  mentorName?: string;
  mentorApproved?: boolean;
  
  parentId?: string;
  parentName?: string;
  parentApproved?: boolean;
  
  hodId?: string;
  hodName?: string;
  hodApproved?: boolean;
  
  createdAt: any;
  updatedAt: any;
}
