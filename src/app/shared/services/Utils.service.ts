import { FormGroup } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { Selection } from "../models/Selection.model";
import * as moment from 'moment';

export class Utils {

  static readonly DATE_FORMAT = 'dd/MM/YYYY';
  static readonly TIME_FORMAT = 'HH:mm';

  static enumToArrayFromNumbers<T>(enumme): Array<T> {
    let selection: Selection[] = [];
    return Object.keys(enumme)
    .filter(k => this.StringIsNumber(k))
    .map(key => enumme[key]);
  }

  static enumToArrayStrings(enumme): string[] {
    return Object.values(enumme)
  }

  static enumToarrayWithStringValuesTrans(enumme: any, translate: TranslateService, translationKey: string) {
    let selection: Selection[] = [];
    let codes: string[] = [];
    selection = Object.keys(enumme)
    .filter(k => !this.StringIsNumber(k))
    .map(k => {
      codes.push(k);
      return {
        label: translate.instant(translationKey + k),
        value: enumme[k],
        inactive: false
      };
    });
    return {
      selection,
      codes
    };
  }

  static enumToarrayWithStringValues(enumme): Selection[] {
    let selection: Selection[] = [];
    for(let key in enumme) {
      if(parseInt(enumme[key]) >= 1) {
        selection.push({label: key, value: enumme[key]});
      }
    }
    return selection;
  }

  private static StringIsNumber = value => isNaN(Number(value)) === false;

  static booleanTranslate(bool: boolean): string {
    return bool ? 'GENERAL.TRUE' : 'GENERAL.FALSE';
  }

  static booleanTranslateOpenStore(bool: boolean): string {
    return bool ? 'GENERAL.OPEN' : 'GENERAL.CLOSED';
  }

  static booleanTranslateOnlineStore(bool: boolean): string {
    return bool ? 'GENERAL.IS_ONLINE' : 'GENERAL.IS_NOT_ONLINE';
  }

  static getUtcOffset(date: Date): Date {
    return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
  }
}
