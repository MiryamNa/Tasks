import { Pipe, PipeTransform } from '@angular/core';
import { StatusEnum } from '../Model/StatusEnum';

@Pipe({
  name: 'hebrewStatus'
})
export class HebrewStatusPipe implements PipeTransform {

  transform(value: number): string {
    switch(value){
      case StatusEnum.all:
        return "הכל";
      case StatusEnum.pending:
        return "מחכה";
      case StatusEnum.process:
        return "בתהליך";
      case StatusEnum.completed:
        return "הושלם";
      case StatusEnum.cancel:
        return "בוטל";
         
    }
    return ""
  }

}
