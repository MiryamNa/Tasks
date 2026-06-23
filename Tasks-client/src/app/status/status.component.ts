import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { StatusEnum } from '../Model/StatusEnum'
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-status',
  imports: [
    CommonModule,
    MatIconModule,
    MatTooltipModule,
  ],
  templateUrl: './status.component.html',
  styleUrl: './status.component.scss',
   providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: StatusComponent,
      multi: true
    },
  ]
})
export class StatusComponent implements ControlValueAccessor {
  theStatusEnum = StatusEnum;
  private _status = StatusEnum.pending;
  @Input() canChangeStatus: boolean = false;
   get status() {
     return this._status;
   }
 
   @Input() set status(val) {
      this._status = val;
      this.propagateChange( this._status);
   }

   statusToString(status:StatusEnum){
      switch(status){
        case StatusEnum.pending:
          return 'ממתין';
          case StatusEnum.process:
          return 'בתהליך';
          case StatusEnum.completed:
          return 'בוצע';
          case StatusEnum.cancel:
          return 'בוטל';
          default:return '';
      }
   }
   propagateChange = (_: any) => {};

   changeStatus(status: StatusEnum) {
    if(this.canChangeStatus){
            this.status = status;
    }
    
   }
  
 
     //  מתודה שכותבת ערך חדש ממודל הטופס לתצוגה או (אם יש צורך) במאפיין DOM
    writeValue(value: any): void {
     if (!value) {
       this.status = StatusEnum.pending;
       return;
      }
      this.status = value;
    }
 
    // מקבלת פונקציה שמתבצעת לאחר שנעשה שינוי בערך של הפקד
    registerOnChange(fn: any): void {
       this.propagateChange = fn;
    }
 
    // מקבלת פונקציה שמתבצעת לאחר שנעשה שינוי בערך של הפקד שנעשה ע"י מגע(במסך מגע)
    registerOnTouched(fn: any): void {
    }
 
    setDisabledState?(isDisabled: boolean): void {
     // this.disabled = isDisabled;
    }
}
