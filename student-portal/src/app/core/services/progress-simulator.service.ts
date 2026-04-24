import { Injectable } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { CourseStateService } from './course-state.service';

/**
 * Innovation feature: simulates real-time progress on enrolled courses.
 * Increments progress slightly every few seconds to demonstrate
 * reactive UI updates and animated progress bars.
 */
@Injectable({ providedIn: 'root' })
export class ProgressSimulatorService {
  private sub?: Subscription;

  start(state: CourseStateService): void {
    if (this.sub) return;
    this.sub = interval(3500).subscribe(() => {
      state.enrolled$.subscribe((list) => {
        list
          .filter((e) => e.progress < 100)
          .forEach((e) => {
            const bump = Math.random() * 4 + 1;
            state.updateProgress(e.courseId, e.progress + bump);
          });
      }).unsubscribe();
    });
  }

  stop(): void {
    this.sub?.unsubscribe();
    this.sub = undefined;
  }
}
