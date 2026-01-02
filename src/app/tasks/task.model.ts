import { InjectionToken, Provider } from '@angular/core';

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';
type TaskStatusOptions = {
  value: 'OPEN' | 'IN_PROGRESS' | 'DONE';
  taskStatus: TaskStatus;
  text: string;
}[];

export const TaskStatusOptions: TaskStatusOptions = [
  {
    value: 'OPEN',
    taskStatus: 'OPEN',
    text: 'Open',
  },
  {
    value: 'IN_PROGRESS',
    taskStatus: 'IN_PROGRESS',
    text: 'In-Progress',
  },
  {
    value: 'DONE',
    taskStatus: 'DONE',
    text: 'Completed',
  },
];

export const TAST_STATUS_OPTIONS = new InjectionToken<TaskStatusOptions>('task-status-options');


export const taskStatusOptionsProvider: Provider = {
  provide: TAST_STATUS_OPTIONS,
  useValue: TaskStatusOptions,
};

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
