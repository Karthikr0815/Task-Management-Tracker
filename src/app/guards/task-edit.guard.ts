import { CanActivateFn } from '@angular/router';

export const taskEditGuard: CanActivateFn = (route, state) => {
    console.log('TaskEditGuard: Access granted to edit task');
    return true;
};
