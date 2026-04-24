import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../../core/models/course.model';

export type CourseSortKey = 'rating' | 'students' | 'duration' | 'title';

@Pipe({ name: 'courseSort', pure: true })
export class CourseSortPipe implements PipeTransform {
  transform(courses: Course[] | null, key: CourseSortKey, dir: 'asc' | 'desc' = 'desc'): Course[] {
    if (!courses) return [];
    const mult = dir === 'asc' ? 1 : -1;
    return [...courses].sort((a, b) => {
      const va = a[key];
      const vb = b[key];
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * mult;
      return String(va).localeCompare(String(vb)) * mult;
    });
  }
}
