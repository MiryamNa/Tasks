import { Pipe, PipeTransform } from '@angular/core';
import { StatusEnum } from '../Model/StatusEnum';
import { ITask } from '../Model/ITask';

@Pipe({
  name: 'filterStatus'
})
export class FilterStatusPipe implements PipeTransform {

  transform(tasks:ITask[], statusm:StatusEnum): ITask[] {
    if((!statusm&&statusm!=0)||statusm==StatusEnum.all){
      return tasks
    }
    return tasks.filter(x=>x.status==statusm);
  }

}
