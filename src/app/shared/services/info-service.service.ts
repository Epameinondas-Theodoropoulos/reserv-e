import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/auth/auth.service';
import { InfoPageModule } from '../pages/info/info.module';
import { ApplicationHttpClient } from './base-data.service';

@Injectable()
export class InfoServiceService {

  constructor(
    private authService: AuthService,
    private appHttpClient: ApplicationHttpClient,
    private toastCtrl: ToastController
  ) { }
  
}
