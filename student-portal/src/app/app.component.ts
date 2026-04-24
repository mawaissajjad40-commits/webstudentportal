import { Component, OnInit } from '@angular/core';
import { CourseStateService } from './core/services/course-state.service';
import { ProgressSimulatorService } from './core/services/progress-simulator.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="logo">SP</div>
          <div>
            <div class="brand-name">Scholar<span class="gradient-text">Path</span></div>
            <div class="brand-sub">Smart Student Portal</div>
          </div>
        </div>

        <nav class="nav">
          <a routerLink="/dashboard" routerLinkActive="active">
            <span class="dot"></span>Dashboard
          </a>
          <a routerLink="/courses" routerLinkActive="active">
            <span class="dot"></span>Courses
          </a>
          <a routerLink="/profile" routerLinkActive="active">
            <span class="dot"></span>Profile
          </a>
        </nav>

        <div class="sim-card">
          <div class="sim-title">Live Progress</div>
          <div class="sim-sub">Simulating learning activity</div>
          <div class="sim-pulse"></div>
        </div>
      </aside>

      <main class="main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrls: ['./app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  constructor(
    private state: CourseStateService,
    private simulator: ProgressSimulatorService,
  ) {}

  ngOnInit(): void {
    this.simulator.start(this.state);
  }
}
