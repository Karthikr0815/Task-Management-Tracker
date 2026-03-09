import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { Observable, map } from 'rxjs';
import { FilterTasksPipe } from '../../pipes/filter-tasks.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatButtonModule, MatIconModule, 
    RouterLink, FilterTasksPipe, HighlightDirective, MatSelectModule, 
    FormsModule, MatProgressBarModule
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {
  tasks$!: Observable<Task[]>;
  displayedColumns: string[] = ['title', 'priority', 'status', 'dueDate', 'actions'];
  filterPriority = 'all';
  filterStatus = 'all';

  // Requirement 7: Productivity Calculation
  completionRate$!: Observable<number>;

  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.tasks$ = this.taskService.getTasks();

    // Calculate percentage of completed tasks for the progress bar
    this.completionRate$ = this.tasks$.pipe(
      map(tasks => {
        if (!tasks || tasks.length === 0) return 0;
        const completed = tasks.filter(t => t.status === 'completed').length;
        return (completed / tasks.length) * 100;
      })
    );

    // Requirement 3: Handle specific route filters (e.g., from the "Completed" link)
    const routeFilter = this.route.snapshot.data['filter'];
    if (routeFilter) {
      this.filterStatus = routeFilter;
    }
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
  }
}