import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ITask } from '../Model/ITask';
import { StatusEnum } from '../Model/StatusEnum';
import { HoverHighLightDirective } from '../directives/hover-high-light.directive';
import { HebrewStatusPipe } from '../pipes/hebrew-status.pipe';
import { TaskComponent } from '../task/task.component';
import { FormsModule } from '@angular/forms';
import { FilterStatusPipe } from '../pipes/filter-status.pipe';
import { TasksComponent } from '../tasks/tasks.component';

@Component({
  selector: 'app-tasks-dashboard',
  imports: [CommonModule
        ,HebrewStatusPipe,
        TaskComponent  ,
        FormsModule,
        
     ],
  templateUrl: './tasks-dashbord.component.html',
  styleUrl: './tasks-dashbord.component.scss'
})
export class TasksDashboardComponent {
   @Input() tasksList: ITask[] = [];
   theStatusEnum=StatusEnum
}
