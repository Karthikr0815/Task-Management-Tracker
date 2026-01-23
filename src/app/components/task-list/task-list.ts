import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';
import { FilterTasksPipe } from '../../pipes/filter-tasks.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, RouterLink, FilterTasksPipe, HighlightDirective, MatSelectModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {
  tasks$!: Observable<Task[]>;
  displayedColumns: string[] = ['title', 'priority', 'status', 'dueDate', 'actions'];
  filterPriority = 'all';
  filterStatus = 'all';

  constructor(private taskService: TaskService) { }

  ngOnInit() {
    this.tasks$ = this.taskService.getTasks();
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
  }
}
