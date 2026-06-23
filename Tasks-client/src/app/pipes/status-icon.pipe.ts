import { Pipe, PipeTransform } from '@angular/core';
import { StatusEnum } from '../Model/StatusEnum';

@Pipe({
  name: 'statusIcon'
})
export class StatusIconPipe implements PipeTransform {

  transform(status:StatusEnum): string {
    switch (status){
      case StatusEnum.pending:
         return 'hourglass_empty';
      case StatusEnum.process:
        return 'hourglass_top';
      case StatusEnum.completed:
        return 'check';
      case StatusEnum.cancel:
        return 'cancel';
    }
    return '';
  }

}
