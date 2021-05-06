// import { Injectable, OnDestroy } from "@angular/core";
// import { HttpClient } from "@angular/common/http";
// import { environment } from "../../environments/environment";
// import { BehaviorSubject, from } from "rxjs";
// import { User } from "../shared/models/user.model";
// import { map, tap } from "rxjs/operators";
// import {Plugins} from '@capacitor/core';
// import { parse } from 'querystring';
// import { ApplicationHttpClient } from "../shared/services/base-data.service";
// import { StorageService } from "../shared/services/storage.service";

// export interface AuthResponseData {
//   // kind: string;
//   token: string;
//   email: string;
//   // refreshToken: string;
//   id: number;
//   // expiresIn: string;
//   // registered?: boolean;
// }

// @Injectable({
//   providedIn: "root"
// })
// export class AuthService implements OnDestroy {
//   // ta vgazoume giati tha kanoyme diaforetika twra to authentication.
//   // ftiaxame to user.model.ts poy den to eixam prin
//    private _userIsAuthneticated: boolean = false ; // kanonika false. to kanoume tru gia na mhn patame synexeia login
//    private _userId: string = null;
//   private _user = new BehaviorSubject<User>(null);
//   // private activeLogoutTimer: any;

//   constructor(
//     private appHttpClient: ApplicationHttpClient,
//     private storage: StorageService
//     ) {}

//   autoLogin()
//   {
//     //to from pairnei ena promise kai thn akouei kai thn metatrepei se ena observable
//     return from(this.storage.get('authData'))
//     .pipe(
//       //I will need the map operator to convert that data I'm extracting from the storage to something I can use for actually creating a user object
//       map(storedData => {
//         if(!storedData)
//         {
//           return null;
//         }

//         const user = new User(
//           storedData.userId,
//           storedData.email,
//           storedData.token,
//         );
//         return user;
//       }),
//       tap(user => {
//         if(user)
//         {
//           this._user.next(user);
//           // this.autoLogout(user.tokenDuration);
//         }
//       }),
//       map(user => {
//         return !!user;
//       })
//     );
//   }

  
// /*private autoLogout(duration: number)
//   {
//     if(this.activeLogoutTimer)
//     {
//       clearTimeout(this.activeLogoutTimer);
//     }
//     this.activeLogoutTimer = setTimeout(() => {
//       this.logout();
//     }, duration);
//   }
// */
  
// get userIsAuthneticated() {
//     console.log("get gia userIsAuthneticated");
//     // return this._userIsAuthneticated;
//     return this._user.asObservable().pipe(
//       map(user => {
//         if (user) {
//           return !!user.token;
//         } else {
//           return false;
//         }
//       }) //gyrnaei ena boolean
//     );
//   }

//   get userId() {
//     //  return this._userId;
//     return this._user.asObservable().pipe(
//       map(user => {
//         if (user) {
//           return user.id;
//         } else {
//           return null;
//         }
//       }) //gyrnaei ena string
//     );
//   }

//   get token()
//   {
//     return this._user.asObservable().pipe(
//       map(user => {
//         if (user) {
//           return user.token;
//         } else {
//           return null;
//         }
//       }) 
//     );
//   }

//   login(email: string, password: string) {
//     // twra epeidh tha kanoyme kanoniko login tha to valoyme se allo shmeio
//     this._userIsAuthneticated = true;
//     //debugger;
//     const request = {
//       "username":"simple",
//       "password":"gala!@222"
//     }
//     debugger;
//     return this.appHttpClient.post(environment.endpoints.auth.login, request)
//     .pipe(
//       map((userData: any) => {
//         debugger;
//         let userMappedData: AuthResponseData = {
//           id: userData.id,
//           email: userData.email,
//           token: userData.token
//         }
//         return userMappedData;
//       }),
//       tap(this.setUserData.bind(this))
//     )
//   }

//   logout() {
//     this._userIsAuthneticated = false;
//     this._user.next(null);
//     this.storage.remove('authData');
//   }

//   /*
//   signup(email: string, password: string) {
//     return this.http
//       .post<AuthResponseData>(
//         `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${environment.firebaseAPIKey}`,
//         {
//           email: email,
//           password: password,
//           returnSecureToken: true
//         }
//       )
//       .pipe(
//         //to vazoume xwris parenthesi epeidh den theloume na ektelesoume auton ton kwdika otan ginei parsed
//         // anti aytou tha perasoume ena reference ayths ths methodou sthn tap methodo wste na ektelestei
//         tap(this.setUserData.bind(this)) //tap into that observable chaing and execute some code
//       );
//   }
// */


//   private setUserData(userData: AuthResponseData) {

//     const user = new User(
//       userData.id,
//       userData.email,
//       userData.token,
//     );

//     debugger;
//     this._user.next(user);
//     // this.autoLogout(user.tokenDuration);
//     this.storeAuthData(userData.id, userData.token, userData.email );
//   }

  

  
//   private storeAuthData(userId: number, token: string,email: string , tokenExpirationDate?: string )
//   {
//     const data = {
//       userId: userId,
//       token: token,
//       email: email
//     };
//     this.storage.set('authData', data); // to theloume gia to autologin
//   }

  

//   ngOnDestroy()
//   {
//     // if(this.activeLogoutTimer)
//     // {
//     //   clearTimeout(this.activeLogoutTimer);
//     // }
//   }
// }
