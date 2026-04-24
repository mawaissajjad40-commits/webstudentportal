import { Component, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { CourseStateService } from '../../core/services/course-state.service';
import { CourseSortKey } from '../../shared/pipes/course-sort.pipe';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss'],
  standalone: false,
})
export class CoursesComponent implements OnDestroy {
  readonly courses$ = this.state.courses$;
  readonly enrolled$ = this.state.enrolled$;

  // Debounced smart search
  private readonly searchInput$ = new Subject<string>();
  readonly query$ = new BehaviorSubject<string>('');

  sortKey: CourseSortKey = 'rating';
  sortDir: 'asc' | 'desc' = 'desc';
  activeCategory = 'All';
  readonly categories = ['All', 'Engineering', 'Design', 'Data', 'Business', 'Science'];

  private readonly destroy$ = new Subject<void>();

  constructor(private state: CourseStateService) {
    this.searchInput$
      .pipe(debounceTime(220), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((q) => this.query$.next(q));
  }

  onSearch(value: string): void { this.searchInput$.next(value); }

  setSort(key: CourseSortKey): void {
    if (this.sortKey === key) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortDir = 'desc';
    }
  }

  isEnrolled(id: string): boolean { return this.state.isEnrolled(id); }

  getProgress(id: string, enrolled: { courseId: string; progress: number }[]): number {
    return enrolled.find((e) => e.courseId === id)?.progress ?? 0;
  }

  enroll(id: string): void { this.state.enroll(id); }
  unenroll(id: string): void { this.state.unenroll(id); }

  trackById = (_: number, c: { id: string }) => c.id;

  filterByCategory<T extends { category: string }>(list: T[], cat: string): T[] {
    return list.filter((c) => c.category === cat);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
