import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseSearchPipe } from './pipes/course-search.pipe';
import { CourseSortPipe } from './pipes/course-sort.pipe';
import { CourseCardComponent } from './components/course-card.component';

@NgModule({
  declarations: [CourseSearchPipe, CourseSortPipe, CourseCardComponent],
  imports: [CommonModule, FormsModule],
  exports: [
    CommonModule,
    FormsModule,
    CourseSearchPipe,
    CourseSortPipe,
    CourseCardComponent,
  ],
})
export class SharedModule {}
