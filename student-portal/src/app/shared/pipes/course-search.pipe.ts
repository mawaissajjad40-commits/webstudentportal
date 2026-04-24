import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../../core/models/course.model';

/**
 * Filters a list of courses by a free-text query across
 * title, instructor, category and tags.
 */
@Pipe({ name: 'courseSearch', pure: true })
export class CourseSearchPipe implements PipeTransform {
  transform(courses: Course[] | null, query: string): Course[] {
    if (!courses) return [];
    const q = (query ?? '').trim().toLowerCase();
    if (!q) return courses;
    return courses.filter((c) => {
      const haystack = [
        c.title,
        c.instructor,
        c.category,
        c.level,
        ...c.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }
}
