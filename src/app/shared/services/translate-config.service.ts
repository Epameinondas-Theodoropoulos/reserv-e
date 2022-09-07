import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class TranslateConfigService {

  constructor(
    private translate: TranslateService,
    private storage: StorageService
    
  ) {
      // this language will be used as a fallback when a translation isn't found in the current language
      // translate.setDefaultLang('el');

      // the lang to use, if the lang isn't available, it will use the current loader to get them
      // translate.use('el');
      translate.use(localStorage.getItem('locale'));

   }

  getDefaultLanguage(): string {
    let language = this.translate.getDefaultLang()//this.translate.getBrowserLang();
    this.translate.setDefaultLang(language);
    return language;
  }

  setLanguage(setLang): void {
    this.translate.use(setLang);
    localStorage.setItem('locale', setLang);
  }

}
