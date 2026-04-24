import { Component } from '@angular/core';
import { CourseStateService } from '../../core/services/course-state.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  standalone: false,
})
export class ProfileComponent {
  readonly profile$ = this.state.profile$;
  readonly enrolled$ = this.state.enrolledCourses$;
  readonly stats$ = this.state.stats$;

  constructor(private state: CourseStateService) {}

  unenroll(id: string): void { this.state.unenroll(id); }
}
