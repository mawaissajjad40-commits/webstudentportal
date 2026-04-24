import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { Course, EnrolledCourse, StudentProfile } from '../models/course.model';
import { MOCK_COURSES, MOCK_PROFILE } from '../models/mock-data';

const STORAGE_KEY = 'ssp.enrolled.v1';

/**
 * Centralized state for the Smart Student Portal.
 * BehaviorSubject-based store with reactive selectors.
 * Persists enrollments to localStorage.
 */
@Injectable({ providedIn: 'root' })
export class CourseStateService {
  private readonly _courses$ = new BehaviorSubject<Course[]>(MOCK_COURSES);
  private readonly _enrolled$ = new BehaviorSubject<EnrolledCourse[]>(this.loadFromStorage());
  private readonly _profile$ = new BehaviorSubject<StudentProfile>(MOCK_PROFILE);

  // -------- Selectors --------
  readonly courses$: Observable<Course[]> = this._courses$.asObservable();
  readonly enrolled$: Observable<EnrolledCourse[]> = this._enrolled$.asObservable();
  readonly profile$: Observable<StudentProfile> = this._profile$.asObservable();

  readonly enrolledCourses$: Observable<Array<{ course: Course; enrollment: EnrolledCourse }>> =
    combineLatest([this.courses$, this.enrolled$]).pipe(
      map(([courses, enrolled]) =>
        enrolled
          .map((e) => {
            const course = courses.find((c) => c.id === e.courseId);
            return course ? { course, enrollment: e } : null;
          })
          .filter((x): x is { course: Course; enrollment: EnrolledCourse } => x !== null),
      ),
    );

  readonly stats$ = combineLatest([this.courses$, this.enrolled$]).pipe(
    map(([courses, enrolled]) => {
      const totalHours = enrolled.reduce((sum, e) => {
        const c = courses.find((x) => x.id === e.courseId);
        return sum + (c ? (c.duration * e.progress) / 100 : 0);
      }, 0);
      const avgProgress = enrolled.length
        ? enrolled.reduce((s, e) => s + e.progress, 0) / enrolled.length
        : 0;
      const completed = enrolled.filter((e) => e.progress >= 100).length;
      return {
        enrolledCount: enrolled.length,
        completed,
        avgProgress: Math.round(avgProgress),
        hoursLearned: Math.round(totalHours),
      };
    }),
  );

  // -------- Mutations --------
  enroll(courseId: string): void {
    const current = this._enrolled$.value;
    if (current.some((e) => e.courseId === courseId)) return;
    const next: EnrolledCourse = {
      courseId,
      enrolledAt: Date.now(),
      progress: 0,
      lastAccessed: Date.now(),
    };
    this._enrolled$.next([...current, next]);
    this.persist();
  }

  unenroll(courseId: string): void {
    this._enrolled$.next(this._enrolled$.value.filter((e) => e.courseId !== courseId));
    this.persist();
  }

  updateProgress(courseId: string, progress: number): void {
    const clamped = Math.max(0, Math.min(100, progress));
    this._enrolled$.next(
      this._enrolled$.value.map((e) =>
        e.courseId === courseId ? { ...e, progress: clamped, lastAccessed: Date.now() } : e,
      ),
    );
    this.persist();
  }

  isEnrolled(courseId: string): boolean {
    return this._enrolled$.value.some((e) => e.courseId === courseId);
  }

  // -------- Recommendation engine --------
  /**
   * Naive content-based recommender:
   * scores unwatched courses by tag/category overlap with enrolled set.
   */
  getRecommendations(limit = 3): Observable<Course[]> {
    return combineLatest([this.courses$, this.enrolled$]).pipe(
      map(([courses, enrolled]) => {
        if (!enrolled.length) {
          return [...courses].sort((a, b) => b.rating - a.rating).slice(0, limit);
        }
        const enrolledIds = new Set(enrolled.map((e) => e.courseId));
        const enrolledCourses = courses.filter((c) => enrolledIds.has(c.id));
        const tagWeights = new Map<string, number>();
        const catWeights = new Map<string, number>();
        enrolledCourses.forEach((c) => {
          c.tags.forEach((t) => tagWeights.set(t, (tagWeights.get(t) ?? 0) + 1));
          catWeights.set(c.category, (catWeights.get(c.category) ?? 0) + 2);
        });
        return courses
          .filter((c) => !enrolledIds.has(c.id))
          .map((c) => {
            const tagScore = c.tags.reduce((s, t) => s + (tagWeights.get(t) ?? 0), 0);
            const catScore = catWeights.get(c.category) ?? 0;
            return { course: c, score: tagScore + catScore + c.rating };
          })
          .sort((a, b) => b.score - a.score)
          .slice(0, limit)
          .map((x) => x.course);
      }),
    );
  }

  // -------- Persistence --------
  private loadFromStorage(): EnrolledCourse[] {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      return raw ? (JSON.parse(raw) as EnrolledCourse[]) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._enrolled$.value));
      }
    } catch {
      /* ignore */
    }
  }
}
