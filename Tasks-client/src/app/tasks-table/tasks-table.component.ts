import { Component,Input } from '@angular/core';
import { TaskComponent } from '../task/task.component';
import { ITask } from '../Model/ITask';
import { HebrewStatusPipe } from '../pipes/hebrew-status.pipe';
import { HoverHighLightDirective } from '../directives/hover-high-light.directive';
import {MatTableModule} from '@angular/material/table';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-tasks-table',
  imports: [
    HebrewStatusPipe,
    HoverHighLightDirective,
    MatTableModule,
    CommonModule
  ],
  templateUrl: './tasks-table.component.html',
  styleUrl: './tasks-table.component.scss'
})
export class TasksTableComponent {
  @Input() tasksList: ITask[] = [];
  columns:string[]=[]
  ngOnInit():void{
    if(this.tasksList.length){
      this.columns=Object.keys(this.tasksList[0])
    }
  }
}
