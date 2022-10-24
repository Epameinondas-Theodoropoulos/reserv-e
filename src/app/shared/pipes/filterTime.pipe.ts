import { Pipe, PipeTransform } from '@angular/core';
import { DayTimes } from '../models/DayTimes.model';
import * as _ from 'lodash';

@Pipe({
  name: 'filterTime'
})
export class FilterTimePipe implements PipeTransform {

  transform(dayTimes: DayTimes[], when: string): DayTimes[] {
    if(!dayTimes || dayTimes.length === 0) {
      return dayTimes;
    }
    
    if(when === 'before') {
      let temp = _.cloneDeep(dayTimes.filter(d => parseInt(d.hours) <= 23 && parseInt(d.hours) >= 12))
      return temp;
    } else if(when === 'after') {
      let afterTimes = _.cloneDeep(dayTimes.filter(d => parseInt(d.hours) <= 6 && parseInt(d.hours) >= 0));
      // afterTimes.forEach(a => a.hours === '0' ? a.hours = '12' : a.hours);
      return afterTimes;
    } else if (when === 'morning') {
      let moringTimes = _.cloneDeep(dayTimes.filter(d => parseInt(d.hours) <= 11 && parseInt(d.hours) >= 7));
      return moringTimes;
    }
  }

}
