import { Injectable } from '@angular/core';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ApplicationHttpClient } from './base-data.service';
// import { EL_LANG, EN_LANG } from './mock-data.service';

@Injectable()
export class TranslateLoaderService implements TranslateLoader {

  constructor(private appHttpClient: ApplicationHttpClient) { }

  getTranslation(lang: string): Observable<JSON> {
    let returnLang;
    // if(lang === 'el') {
    //   returnLang = EL_LANG;
    // } else {
    //   returnLang = EN_LANG;
    // }
    return of(returnLang)
    // return  this.appHttpClient.get('https://backend.res-e-rve.gr/rest/api' + environment.endpoints.shared.receiveLanguage + '/' + lang)
    .pipe(
      map((response: JSON) => {
        return response;
        })
    )
  }
  
}
