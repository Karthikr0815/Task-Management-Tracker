import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterTasks',
})
export class FilterTasksPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
