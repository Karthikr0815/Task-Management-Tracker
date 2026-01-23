import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({
    name: 'filterTasks',
    standalone: true
})
export class FilterTasksPipe implements PipeTransform {
    transform(tasks: Task[] | null, priority?: string, status?: string): Task[] {
        if (!tasks) return [];

        return tasks.filter(task => {
            let matches = true;
            if (priority && priority !== 'all') {
                matches = matches && task.priority === priority;
            }
            if (status && status !== 'all') {
                matches = matches && task.status === status;
            }
            return matches;
        });
    }
}
