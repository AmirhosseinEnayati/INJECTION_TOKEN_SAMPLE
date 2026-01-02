import { Component } from '@angular/core';

import { NewTask } from './new-task/new-task';
import { TasksList } from './tasks-list/tasks-list';
// import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.html',
  imports: [NewTask, TasksList],
  // providers: [TasksService]
})
export class Tasks {}
