import { Directive, ElementRef, Input, OnChanges } from '@angular/core';
import { Task } from '../models/task.model';

@Directive({
    selector: '[appHighlight]',
    standalone: true
})
export class HighlightDirective implements OnChanges {
    @Input() appHighlight: Task | undefined;

    constructor(private el: ElementRef) { }

    ngOnChanges() {
        if (!this.appHighlight) return;

        const task = this.appHighlight;
        const now = new Date();
        const dueDate = new Date(task.dueDate);
        const isOverdue = dueDate < now && task.status !== 'completed';
        const isHighPriority = task.priority === 'high';

        if (isOverdue) {
            this.el.nativeElement.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
            this.el.nativeElement.style.borderLeft = '5px solid red';
        } else if (isHighPriority) {
            this.el.nativeElement.style.backgroundColor = 'rgba(255, 165, 0, 0.1)';
            this.el.nativeElement.style.borderLeft = '5px solid orange';
        } else {
            this.el.nativeElement.style.backgroundColor = '';
            this.el.nativeElement.style.borderLeft = '';
        }
    }
}
