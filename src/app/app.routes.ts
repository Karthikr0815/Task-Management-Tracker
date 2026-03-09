import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';
import { TaskDetail } from './components/task-detail/task-detail';
import { taskEditGuard } from './guards/task-edit.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/tasks', pathMatch: 'full' },
    { path: 'tasks', component: TaskList },
    // Requirement 3: Navigation for Completed Tasks
    { path: 'completed', component: TaskList, data: { filter: 'completed' } },
    { path: 'tasks/add', component: TaskForm },
    { path: 'tasks/:id', component: TaskDetail },
    { path: 'tasks/:id/edit', component: TaskForm, canActivate: [taskEditGuard] },
    { path: '**', redirectTo: '/tasks' }
];