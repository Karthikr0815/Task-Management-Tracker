import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../models/task.model';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    // Port 3000 matches your 'npm run server' configuration
    private apiUrl = 'http://localhost:3000/tasks'; 
    private tasksSubject = new BehaviorSubject<Task[]>([]);
    tasks$ = this.tasksSubject.asObservable();

    constructor(private http: HttpClient) {
        this.refreshTasks();
    }

    /**
     * Requirement 4 & 8: Re-fetches the latest data from the JSON server
     * and updates the observable used by the UI.
     */
    refreshTasks(): void {
        this.http.get<Task[]>(this.apiUrl).subscribe({
            next: (tasks) => this.tasksSubject.next(tasks),
            error: (err) => console.error('Failed to fetch tasks', err)
        });
    }

    getTasks(): Observable<Task[]> {
        return this.tasks$;
    }

    getTaskById(id: string): Task | undefined {
        return this.tasksSubject.value.find(t => t.id === id);
    }

    /**
     * Requirement 4: Sends a POST request to save the new task to db.json.
     * The 'tap' operator ensures the list refreshes only after the server responds.
     */
    addTask(task: Task): void {
        this.http.post<Task>(this.apiUrl, task).pipe(
            tap(() => this.refreshTasks())
        ).subscribe();
    }

    updateTask(updatedTask: Task): void {
        this.http.put<Task>(`${this.apiUrl}/${updatedTask.id}`, updatedTask).pipe(
            tap(() => this.refreshTasks())
        ).subscribe();
    }

    deleteTask(id: string): void {
        this.http.delete(`${this.apiUrl}/${id}`).pipe(
            tap(() => this.refreshTasks())
        ).subscribe();
    }
}