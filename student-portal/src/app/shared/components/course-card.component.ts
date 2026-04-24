import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../../core/models/course.model';

@Component({
  selector: 'app-course-card',
  template: `
    <article class="card fade-up" [style.--hue]="course.thumbnailHue">
      <div class="cover">
        <div class="cover-grad"></div>
        <span class="badge level">{{ course.level }}</span>
        <span class="badge cat">{{ course.category }}</span>
      </div>
      <div class="body">
        <div class="meta">
          <span>★ {{ course.rating }}</span>
          <span>·</span>
          <span>{{ course.students | number }} students</span>
          <span>·</span>
          <span>{{ course.duration }}h</span>
        </div>
        <h3>{{ course.title }}</h3>
        <p class="instructor">by {{ course.instructor }}</p>
        <p class="desc">{{ course.description }}</p>
        <div class="tags">
          <span class="tag" *ngFor="let t of course.tags">{{ t }}</span>
        </div>

        <ng-container *ngIf="enrolled; else enrollTpl">
          <div class="progress-row">
            <div class="progress-track">
              <div class="progress-fill" [style.width.%]="progress"></div>
            </div>
            <span class="progress-label">{{ progress }}%</span>
          </div>
          <button class="btn ghost" (click)="unenrollClick.emit(course.id)">Drop course</button>
        </ng-container>

        <ng-template #enrollTpl>
          <button class="btn primary" (click)="enrollClick.emit(course.id)">Enroll now</button>
        </ng-template>
      </div>
    </article>
  `,
  styleUrls: ['./course-card.component.scss'],
  standalone: false,
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
  @Input() enrolled = false;
  @Input() progress = 0;
  @Output() enrollClick = new EventEmitter<string>();
  @Output() unenrollClick = new EventEmitter<string>();
}
