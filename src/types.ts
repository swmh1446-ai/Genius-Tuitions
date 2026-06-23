export interface SubjectInfo {
  id: string;
  name: string;
  category: 'primary' | 'secondary' | 'higher';
  boards: string[];
  description: string;
  syllabus: string[];
  tutors: string[];
  iconName: string;
}

export interface ReviewInfo {
  id: string;
  studentName: string;
  role: 'Student' | 'Parent';
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface SecurityAttackCheck {
  name: string;
  type: 'XSS' | 'SQLI' | 'LFI' | 'HTML_INJ';
  payload: string;
  explanation: string;
}

export interface SanitizeResult {
  original: string;
  sanitized: string;
  attacksDetected: string[];
  isSafe: boolean;
  logs: string[];
}
