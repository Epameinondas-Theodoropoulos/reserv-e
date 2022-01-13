import { Pipe, PipeTransform } from '@angular/core';
import { DayTimes } from '../models/DayTimes.model';


@Pipe({
  name: 'filterTime'
})
export class FilterTimePipe implements PipeTransform {

  transform(dayTimes: DayTimes[], when: string): DayTimes[] {
    if(!dayTimes || dayTimes.length === 0) {
      return dayTimes;
    }

    if(when === 'before') {
      return dayTimes.filter(d => parseInt(d.hours) <= 23 && parseInt(d.hours) >= 12);
    } else if(when === 'after') {
      let afterTimes = dayTimes.filter(d => parseInt(d.hours) <= 11 && parseInt(d.hours) >= 0);
      afterTimes.forEach(a => a.hours === '0' ? a.hours = '12' : a.hours);
      return afterTimes;
    }
  }

}
