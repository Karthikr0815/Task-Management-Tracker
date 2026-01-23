import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private tasksKey = 'angular-task-tracker-data';
    private tasksSubject = new BehaviorSubject<Task[]>([]);
    tasks$ = this.tasksSubject.asObservable();

    constructor() {
        this.loadTasks();
    }

    private loadTasks() {
        const data = localStorage.getItem(this.tasksKey);
        if (data) {
            this.tasksSubject.next(JSON.parse(data));
        }
    }

    private saveTasks(tasks: Task[]) {
        localStorage.setItem(this.tasksKey, JSON.stringify(tasks));
        this.tasksSubject.next(tasks);
    }

    getTasks(): Observable<Task[]> {
        return this.tasks$;
    }

    getTaskById(id: string): Task | undefined {
        return this.tasksSubject.value.find(t => t.id === id);
    }

    addTask(task: Task): void {
        const currentTasks = this.tasksSubject.value;
        const updatedTasks = [...currentTasks, task];
        this.saveTasks(updatedTasks);
    }

    updateTask(updatedTask: Task): void {
        const currentTasks = this.tasksSubject.value;
        const index = currentTasks.findIndex(t => t.id === updatedTask.id);
        if (index !== -1) {
            const updatedTasks = [...currentTasks];
            updatedTasks[index] = updatedTask;
            this.saveTasks(updatedTasks);
        }
    }

    deleteTask(id: string): void {
        const currentTasks = this.tasksSubject.value;
        const updatedTasks = currentTasks.filter(t => t.id !== id);
        this.saveTasks(updatedTasks);
    }
}
