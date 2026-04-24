export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseCategory = 'Engineering' | 'Design' | 'Business' | 'Data' | 'Science';

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  level: CourseLevel;
  duration: number;       // hours
  rating: number;         // 0-5
  students: number;
  thumbnailHue: number;   // for generated cover gradient
  tags: string[];
  description: string;
}

export interface EnrolledCourse {
  courseId: string;
  enrolledAt: number;
  progress: number;       // 0-100
  lastAccessed: number;
}

export interface StudentProfile {
  name: string;
  email: string;
  major: string;
  year: number;
  avatarHue: number;
}
