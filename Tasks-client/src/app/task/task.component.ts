import { CommonModule } from '@angular/common';
import { Component,Input } from '@angular/core';
import { ITask } from '../Model/ITask';
import { HoverHighLightDirective } from '../directives/hover-high-light.directive';
import { HebrewStatusPipe } from '../pipes/hebrew-status.pipe';
import { FormsModule } from '@angular/forms';
import { StatusIconPipe } from '../pipes/status-icon.pipe';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-task',
  imports: [
       CommonModule,
       HebrewStatusPipe,
       HoverHighLightDirective,
       FormsModule,
       StatusIconPipe,
       MatIconModule
       

       
    ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss'
})
export class TaskComponent {
    @Input() task: ITask = {} as ITask;
}
