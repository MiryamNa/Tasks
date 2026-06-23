import { CommonModule } from '@angular/common';
import { HoverHighLightDirective } from '../directives/hover-high-light.directive';
import { HebrewStatusPipe } from '../pipes/hebrew-status.pipe';
import { TaskComponent } from '../task/task.component';
import { FormsModule } from '@angular/forms';
import { StatusEnum } from '../Model/StatusEnum';
import { ITask } from '../Model/ITask';
import { FilterStatusPipe } from '../pipes/filter-status.pipe';
import { TaskViewMode } from '../Model/TaskViewMode';
import { TasksDashboardComponent } from '../tasks-dashbord/tasks-dashbord.component';
import { TasksTableComponent } from '../tasks-table/tasks-table.component';
import { MatButtonModule } from '@angular/material/button';
import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TaskFormComponent } from '../task-form/task-form.component';
import { MatDialogModule } from '@angular/material/dialog';
import { map, NEVER, Observable, tap } from 'rxjs';
import { TasksService } from '../services/http/tasks.service';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule,
            HebrewStatusPipe,
            FormsModule,
            FilterStatusPipe,
            TasksDashboardComponent,
            TasksTableComponent,
            MatButtonModule,
            MatDialogModule
  ],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent {
     tasksService = inject(TasksService); 
     private dialog = inject(MatDialog);
     private dialogRef: MatDialogRef<TaskFormComponent> | null = null;
     tasksList$ :Observable<ITask[]> = NEVER;

     selectedStatus: StatusEnum = StatusEnum.all;
     viewState: TaskViewMode = TaskViewMode.DashBoard;
     theStateEnum = TaskViewMode;
     theStatusEnum = StatusEnum;
     ngOnInit(): void {
 
  }

   ngAfterViewInit(): void {
     this.loadTasks();
  }
  
  loadTasks(){
     this.tasksList$ = this.tasksService.getTasks$().pipe(
      map(tasks => tasks || []), 
    );
  }


     changeState=()=>{
       this.viewState===TaskViewMode.Table? this.viewState=TaskViewMode.DashBoard:this.viewState=TaskViewMode.Table
     }
     
  addTask(){
    this.dialogRef = this.dialog.open(TaskFormComponent, {
      
      width:'60vw',
      
      disableClose: false,
        data: { task: null }
    });

    this.dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed', result);
      this.dialogRef = null; 
    })
  }
}




