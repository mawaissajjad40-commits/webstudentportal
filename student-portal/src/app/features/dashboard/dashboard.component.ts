import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CourseStateService } from '../../core/services/course-state.service';
import { Course } from '../../core/models/course.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: false,
})
export class DashboardComponent {
  readonly stats$ = this.state.stats$;
  readonly enrolled$ = this.state.enrolledCourses$;
  readonly profile$ = this.state.profile$;
  readonly recommendations$: Observable<Course[]> = this.state.getRecommendations(3);

  constructor(private state: CourseStateService) {}

  enroll(id: string): void { this.state.enroll(id); }
}
