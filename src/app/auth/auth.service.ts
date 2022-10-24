import { Injectable, OnDestroy } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { BehaviorSubject, EMPTY, forkJoin, from, Observable, of } from "rxjs";
import { User } from "../shared/models/user.model";
import { catchError, map, switchMap, take, tap } from "rxjs/operators";
import { ApplicationHttpClient } from "../shared/services/base-data.service";
import { StorageService } from "../shared/services/storage.service";
import { faUserGraduate } from "@fortawesome/free-solid-svg-icons";
import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { User as GoogleUser} from "@codetrix-studio/capacitor-google-auth/dist/esm/definitions";
import { FacebookCurrentAccessTokenResponse, FacebookLogin, FacebookLoginPlugin, FacebookLoginResponse } from '@capacitor-community/facebook-login';
import { GoogleAuth } from "@codetrix-studio/capacitor-google-auth";
import { GoogleData } from "../shared/models/GoogleData.model";
import { UserEnum } from "../shared/models/enums.model";
import { FacebookData, FacebookOriginData } from "../shared/models/FacebookData.model";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { LoadingController, ModalController, NavController, ToastController } from '@ionic/angular';

declare var FB: any;
export interface AuthResponseData {
  // kind: string;
  token: string;
  email: string;
  // refreshToken: string;
  id: number;
  points:number;
  fullName: {
    firstName: string;
    lastName: string
  },
  phone: IonIntlTelInputModel;
  image: string;
  isFromFacebook?: boolean;
  isFromGoogle?: boolean;
  // expiresIn: string;
  // registered?: boolean;
}

@Injectable({
  providedIn: "root"
})
export class AuthService implements OnDestroy {
  // ta vgazoume giati tha kanoyme diaforetika twra to authentication.
  // ftiaxame to user.model.ts poy den to eixam prin
  private _userIsAuthneticated: boolean = false ; // kanonika false. to kanoume tru gia na mhn patame synexeia login
  private _userId: string = null;
  private _user = new BehaviorSubject<User>(null);
  private _isLogedWithGoogle = false;
  private _isLogedWithFacebook = false;
  private _FACEBOOK_PERMISSIONS = ['email', 'user_birthday']//, 'user_photos', 'user_gender'];
  private fbLogin: FacebookLoginPlugin;
  loader;
  // private activeLogoutTimer: any;

  private phoneBackEnd: IonIntlTelInputModel = {
    dialCode: '+30',
    internationalNumber: '+306918888888',
    isoCode: 'gr',
    nationalNumber: '6918888888'
  };

  get FACEBOOK_PERMISSIONS() {
    return this._FACEBOOK_PERMISSIONS;
  }

  get isLogedWithGoogle() {
    return this._isLogedWithGoogle;
  }

  get isLogedWithFacebook() {
    return this._isLogedWithFacebook;
  }

  get FACEBOOK_LOGIN() {
    return this.fbLogin;
  }

  get isAuthData(): Observable<boolean> {
    return from(this.storage.get('authData')).pipe(
      map(authData => {
        if (authData) {
          return !!authData;
        } else {
          return false;
        }
      }) //gyrnaei ena boolean
    );
  }

  get userIsAuthneticated(): Observable<boolean> {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return !!user.token;
        } else {
          return false;
        }
      }) //gyrnaei ena boolean
    );
  }

  get userId(): Observable<number> {
    //  return this._userId;
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.id;
        } else {
          return null;
        }
      }) //gyrnaei ena string
    );
  }

  get token(): Observable<string>
  {
    return this._user.asObservable().pipe(
      map(user => {
        if (user) {
          return user.token;
        } else {
          return null;
        }
      }) 
    );
  }

  get points(): Observable<number> {
    return this._user.asObservable().pipe(
      map(user => {
        if(user) {
          return user.points;
        } else {
          return null;
        }
      })
    )
  }

  get fullname(): Observable<{
    firstname: string;
    lastname: string;
  }> {
    return this._user.asObservable().pipe(
      map(user => {
        if(user) {
          return user.fullname;
        } else {
          return null;
        }
      })
    )
  }

  get email(): Observable<string> {
    return this._user.asObservable().pipe(
      map(user => {
        if(user) {
          return user.email;
        } else {
          return null;
        }
      })
    )
  }

  get phone(): Observable<IonIntlTelInputModel> {
    return this._user.asObservable().pipe(
      map(user => {
        if(user) {
          return user.phone;
        } else {
          return null;
        }
      })
    )
  }

  get image(): Observable<string> {
    return this._user.asObservable().pipe(
      map(user => {
        if(user) {
          return user.image;
        } else {
          return null;
        }
      })
    )
  }

  constructor(
    private appHttpClient: ApplicationHttpClient,
    private storage: StorageService,
    private http: HttpClient,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
    ) {
      this.setupFbLogin();
    }

  autoLogin(guard?: string): Observable<boolean> {
    //to from pairnei ena promise kai thn akouei kai thn metatrepei se ena observable
    const FACEBOOK_CREDENTIALS = from(this.storage.get('FACEBOOK_CREDENTIALS'));
    const GOOGLE_CREDENTIALS = from(this.storage.get('GOOGLE_CREDENTIALS'));
    const authData = from(this.storage.get('authData'));
    
    // return forkJoin([authData ,FACEBOOK_CREDENTIALS, ])
    // .pipe(
    //   switchMap(response => {
    //     if(!response || !response[0] || !response[0].token || !response[0].userId) {
    //       return of(null);
    //     }

    //     const reguralLogin = {
    //       id: response[0].userId,
    //       token: response[0].token
    //     }

    //     const facebookLogin = {
    //       facebookUserId: response[1]?.userId, 
    //       facebookToken: response[1]?.facebookToken,
    //       isLogedWithFacebook: response[1]?.isLogedWithFacebook
    //     }

    //     if (false) {
    //       // return this.loginFacebook(facebookLogin.facebookUserId, facebookLogin.facebookToken)
    //       return from(this.reauthorizeLoginFacebook())
    //       .pipe(
    //         switchMap(loginFacebook => loginFacebook),
    //         switchMap(() => this._user),
    //         map(user => {
    //           
    //           if(guard === 'AuthGuard') {
    //               return true;
    //           }
    //           
    //           return !!user;
    //         })
    //       );
    //     } else {
    //       return of(true)
    //       // return this.appHttpClient.post(environment.endpoints.auth.autologin, reguralLogin)
    //       .pipe(
    //         map(storedData => {
    //           if(!storedData) {
    //             return null;
    //           }
      
    //           // const user = new User(
    //           //   storedData.id,
    //           //   storedData.email,
    //           //   storedData.points,
    //           //   storedData.fullname,
    //           //   storedData.phone,
    //           //   storedData.token,
    //           // );
    //           //prosorina giati apo tiw 22/10/21 den douleue to endpoint

    //           return user;
    //         }),
    //         tap((user: User) => {
    //           if(user) {
    //             this._user.next(user);
    //             this.storeAuthData(user);
    //             // this.autoLogout(user.tokenDuration);
    //           }
    //         }),
    //         map(user => {
    //           if(guard === 'AuthGuard') {
    //               return true;
    //           }
    //           return !!user;
    //         })
    //       )
    //     }
        
        
    //   }),
    // )

    // return from(this.storage.get('authData'))
    return forkJoin([authData ,FACEBOOK_CREDENTIALS, GOOGLE_CREDENTIALS])
    .pipe(
      switchMap(authData => {
        if(!authData || !authData[0] || !authData[0].token || !authData[0].userId) {
          this.storage.remove('authData');
          this.storage.remove('FACEBOOK_CREDENTIALS');
          this.storage.remove('GOOGLE_CREDENTIALS');
          return of(null);
        }

        this.loader = this.loaderCtrl('Simple');
        
        const request = {
          id: authData[0].userId,
          token: authData[0].token
        }

        if(authData[1]) {
          
        } else if(authData[2]) {

        } else {

        }
        // return of(authData)
        return this.http.post(environment.officialDomain + environment.endpoints.auth.autoLogin, request)
      }),
      map((storedData: any) => {
        
        if(!storedData) {
          return null;
        }

        const user = new User(
          storedData.id,
          storedData.email,
          storedData.points,
          {
            firstname: storedData.fullName?.firstName,
            lastname: storedData.fullName?.lastName
          },
          this.phoneBackEnd,
          storedData.image,
          storedData.token,
        );
        this._isLogedWithFacebook = storedData.isFromFacebook;
        this._isLogedWithGoogle = storedData.isFromGoogle;
        
        //prosorina giati apo tiw 22/10/21 den douleue to endpoint
        // const user = new User(
        //   1,
        //   'nondas90@gmail.com',
        //   2000,
        //   {
        //     firstname: 'Epameinondas',
        //     lastname: 'Theodoropoulos'
        //   },
        //   this.phoneBackEnd,
        //   storedData.image,
        //   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38'
        // );
        return user;
      }),
      tap((user: User) => {
        if(user) {
          this._user.next(user);
          this.storeAuthData(user);
          // this.autoLogout(user.tokenDuration);
        } else {
          this._user.next(null);
        }
      }),
      map(user => {
        if(guard === 'AuthGuard') {
            return true;
        }
        return !!user;
      }),
      catchError(error => {
        this.showErrorToast();
        if (this.loader) {
          this.loader = null;
          this.loadingCtrl.dismiss();
        }
        this.storage.remove('authData');
        this.storage.remove('FACEBOOK_CREDENTIALS');
        this.storage.remove('GOOGLE_CREDENTIALS');
        
        return of(false)
      })
    );
  }

  undefinedUser(): void {
    this._user.next(null);
  }

  // login(credentials: {username, password}): Observable<AuthResponseData> {
  //   const request = credentials
  //   // {
  //   //   "username":"simple",
  //   //   "password":"gala!@222"
  //   // }
  //   this.autosetAuthData(); //prosorina giati apo tiw 22/10/21 den douleue to endpoint
  //   return this.appHttpClient.post(environment.endpoints.auth.login, request)
  //   .pipe(
  //     map((userData: any) => {
  //       let userMappedData: AuthResponseData = {
  //         id: userData.id,
  //         email: userData.email,
  //         token: userData.token,
  //         points: userData.points,
  //         fullname: {
  //           firstName: userData.firstΝame,
  //           lastName: userData.lastΝame
  //         },
  //         phone: userData.phone,
  //         image: userData.image
  //       }
  //       return userMappedData;
  //     }),
  //     tap(this.setUserData.bind(this))
  //   )
  // }

  logout() {
    
    if(this._isLogedWithFacebook) {
      // this.fbLogoutUser();
      this.logoutFacebook();
    } else if(this._isLogedWithGoogle) {
      this.logoutGoogle();
    }
    // return this.appHttpClient.get(environment.endpoints.auth.logout)
    return this.http.get(environment.officialDomain + environment.endpoints.auth.logout)
      .pipe(
        tap(resp => {
          this._user.next(null)
          this.storage.remove('authData');
        })
      )
  }

  fbLogoutUser() {
    FB.getLoginStatus((response) => {
      
        if (response && response.status === 'connected') {
          
          FB.logout((response) => {
              document.location.reload();
          });
        }
    });
  }

  async logoutFacebook(): Promise<void> {
    await this.fbLogin.logout();
    await this.storage.remove('FACEBOOK_CREDENTIALS');
  }

  async logoutGoogle(): Promise<void> {
    await GoogleAuth.signOut();
    await this.storage.remove('GOOGLE_CREDENTIALS');
  }

  async reauthorizeFacebook(): Promise<void> {
    await this.fbLogin.reauthorize();
  }

  async getCurrentTokenReauthorizeFacebook() {
    const result: FacebookCurrentAccessTokenResponse = await this.fbLogin.getCurrentAccessToken();
    console.log('AUTLOGIN-CURRENTACCESS-FACEBOOK: ', result)
    
    return this.loginFacebook(result.accessToken?.userId, result.accessToken?.token)
  }

  async reauthorizeLoginFacebook() {
    const FACEBOOK_PERMISSIONS = this.FACEBOOK_PERMISSIONS;
    const result: FacebookLoginResponse = await this.fbLogin.login({ permissions: FACEBOOK_PERMISSIONS });
    console.log('AUTLOGIN-LOGIN-FACEBOOK: ', result);
    
    return this.getCurrentTokenReauthorizeFacebook();
  }

  async refreshGoogle(): Promise<void> {
    const authentication = await GoogleAuth.refresh();
  }

  async setupFbLogin(): Promise<void> {
    this.fbLogin = FacebookLogin;
  }
  
  signup(credentials: {email, password, firstname, lastname}): Observable<AuthResponseData> {
    credentials['role'] = 'simple-user';
    const request = credentials;
    return this.appHttpClient
      .post(environment.endpoints.auth.register, request )
      .pipe(
        map((userData: any) => {
          let userMappedData: AuthResponseData = {
            id: userData.id,
            email: userData.email,
            token: userData.token,
            points: userData.points,
            fullName: {
              firstName: userData.firstName,
              lastName: userData.lastName
            },
            phone: userData.phone,
            image: userData.image
          }
          return userMappedData;
        }),
        tap(this.setUserData.bind(this)) //tap into that observable chaing and execute some code
      );
  }

  async loaderCtrl(from: string) {
    let text: string;
    if (from === 'Facebook') {
      text = 'Σύνδεση μέσω Facebook...';
    } else if (from === 'Google') {
      text = 'Σύνδεση μέσω Google...';
    } else {
      text = '';
    }
    const loader = await this.loadingCtrl
    .create({ keyboardClose: true, message: text });

    loader.present();

    return loader;
  }

//   this is the flow:

// you call facebook's api getting a token and check if everything's fine in your backend (server side)
// you store that token in your database
// you send a "ok, this is the token, this token is good," to your client (your app) and you store it in locale storage.
// when you access the app, you do a "get the token " from your local storage and send it to your backend, if the token is good->access the app, otherwise redirect to login page

  loginFacebook(userId: string, token: string): Observable<boolean> {
    this.loader = this.loaderCtrl('Facebook');
    this.storage.set('FACEBOOK_CREDENTIALS', {facebookUserId: userId, facebookToken: token, isLogedWithFacebook: true});
    return this.appHttpClient.getFacebook(userId, token)
    .pipe(
      map((resp: FacebookOriginData) => {
        console.log('FacebookOriginData: ', resp)
        const parseName: any = this.parseName(resp.name);
        const credentials = {
          email: resp.email,
          firstname: parseName.firstName,
          lastname: parseName.lastName,
          token: token,
          facebookUserId: userId,
          image: resp.picture.data.url
        }
        return credentials;
      }),
      switchMap(credentials => {
        return this.signupFacebook(credentials);
      }),
      map(r => {
        
        console.log(!!r)
        return !!r;
      }),
      catchError(error => {
        
        this.showErrorToast();
        if (this.loader) {
          this.loader = null;
          this.loadingCtrl.dismiss();
        }
        return of(false)
      })
    )
  }

  loginGoogle(user): Observable<AuthResponseData> {
    this.loader = this.loaderCtrl('Google');
    const googleName: string = user.name ? user.name : user.displayName;
    const parseName: any = this.parseName(googleName);
    const credentials = {
      authentication: {
        accessToken: user.authentication?.accessToken,
        idToken: user.authentication?.idToken,
        expires: user.authentication?.expires,
        expires_in: user.authentication?.expires_in
      },
      email: user.email,
      firstname: parseName.firstName,
      lastname: parseName.lastName,
      serverAuthCode: user.serverAuthCode,
      image: user.imageUrl
    }
    console.log(credentials)
    return this.signupGoogle(credentials);
  }

  signupGoogle(credentials: {authentication: {accessToken: string, idToken: string, expires: number, expires_in: number}, email: string, firstname: string, lastname: string, serverAuthCode: string, image: string}) {
    console.log('Google Credentials: ', credentials);
    
    this.storage.set('GOOGLE_CREDENTIALS', credentials);
    return this.getBase64ImageFromUrl(credentials.image)
    .pipe(
      switchMap((base64Image) => {
        const image: string = base64Image ? base64Image : 'https://swiperjs.com/demos/images/nature-1.jpg';
        const googleData: GoogleData = {
          authentication: {
            accessToken: credentials.authentication.accessToken,
            idToken: credentials.authentication.idToken,
            expires: credentials.authentication.expires ? credentials.authentication.expires : null,
            expires_in: credentials.authentication.expires_in ? credentials.authentication.expires_in : null
          },
          email: credentials.email,
          firstName: credentials.firstname,
          lastName: credentials.lastname,
          serverAuthCode: credentials.serverAuthCode ? credentials.serverAuthCode : null,
          image: image,
          role: UserEnum.SIMPLE_USER
        };
        
        return this.http.post(environment.officialDomain + environment.endpoints.auth.googleRegister, googleData)
        // return of(true)
        .pipe(
          map((userData: AuthResponseData) => {
            console.log('userData: ', userData);

            // const userMappedDataDemo: AuthResponseData = {
            //   id: 389, //userData.id, mexri na ftiaxtei
            //   email: credentials.email, //pros to paron . kanonika to pairnoume apo to backend
            //   token: credentials.authentication.idToken, //pros to paron . kanonika to stelnoume gia epivevaisi sto backend
            //   points: 2000, //userData.points, mexri na ftiaxtei
            //   fullname: {
            //     firstname: credentials.firstname, //kanonika to pairnoume apo to backend
            //     lastname: credentials.lastname //kanonika to pairnoume apo to backend
            //   },
            //   phone: this.phoneBackEnd,//userData.phone mexri na ftiaxtei,
            //   image: image, //"https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c" ////userData.image mexri na ftiaxtei,
            //   isFromGoogle: true,
            //   isFromFacebook: false,
            // };
            const userMappedData: AuthResponseData = {
              ...userData,
              phone: this.phoneBackEnd,
              isFromFacebook: false,
              isFromGoogle: true
            };
            
            this._isLogedWithGoogle = true;
            return userMappedData;
          }),
          tap(this.setUserData.bind(this)) //tap into that observable chain and execute some code
        );
      }),
      catchError(error => {
        this.showErrorToast();
        if (this.loader) {
          this.loader = null;
          this.loadingCtrl.dismiss();
        }
        return of(null)
      })
    )


  }

  signupFacebook(credentials: {email: string, firstname: string, lastname: string, token: string, facebookUserId: string, image: string}): Observable<AuthResponseData> {
    console.log("Facebook Credentials: ", credentials)
    // return from (this.getBase64ImageFromUrl(credentials.image)
    // .catch(err => console.error(err))
    // )
    return this.getBase64ImageFromUrl(credentials.image)
    .pipe(
      switchMap((base64Image) => {
        const image: string = base64Image ? base64Image : 'https://swiperjs.com/demos/images/nature-1.jpg';
        const facebookData: FacebookData = {
          email: credentials.email,
          firstName: credentials.firstname,
          lastName: credentials.lastname,
          token: credentials.token,
          role: UserEnum.SIMPLE_USER,
          image: image
        };

        return this.http.post(environment.officialDomain + environment.endpoints.auth.facebookRegister, facebookData)
        // return of(true)
        .pipe(
          map((userData: AuthResponseData) => {
            
            if (!userData) {
              return null;
            }
            console.log('userData: ', userData);
    
            // const userMappedDataDemo: AuthResponseData = {
            //   id: 345, //userData.id, mexri na ftiaxtei
            //   email: credentials.email, //pros to paron . kanonika to pairnoume apo to backend
            //   token: credentials.token, //pros to paron . kanonika to stelnoume gia epivevaisi sto backend
            //   points: 2000, //userData.points, mexri na ftiaxtei
            //   fullname: {
            //     firstname: credentials.firstname, //kanonika to pairnoume apo to backend
            //     lastname: credentials.lastname //kanonika to pairnoume apo to backend
            //   },
            //   phone: this.phoneBackEnd, //userData.phone mexri na ftiaxtei
            //   image: credentials.image,//"https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c" ////userData.image mexri na ftiaxtei,
            //   isFromFacebook: true,
            //   isFromGoogle: false
            // };

            const userMappedData: AuthResponseData = {
              ...userData,
              phone: this.phoneBackEnd,
              isFromFacebook: true,
              isFromGoogle: false
            };
            this._isLogedWithFacebook = true;
            
            return userMappedData;
          }),
          tap(this.setUserData.bind(this)), //tap into that observable chain and execute some code
          catchError(error => {
            
            this.showErrorToast();
            if (this.loader) {
              this.loader = null;
              this.loadingCtrl.dismiss();
            }
            return of(null)
          })
        );
      })
    )
 
  }

  // return from (this.getBase64ImageFromUrl(credentials.image)
  // .catch(err => console.error(err))
  // ).pipe(
  //   switchMap((base64Image) => {
// gia na paizei me to apo katw


  // async getBase64ImageFromUrl2(imageUrl): Promise<string> {

  //   let res = await fetch(imageUrl);
  //   let blob = await res.blob();
  
  //   return new Promise<string>((resolve, reject) => {
  //     let reader = new FileReader();
  //     reader.onload = () => {
  //         resolve(reader.result as string);
  //     };
  
  //     reader.onerror = () => {
  //       return reject(this);
  //     };
  //     reader.readAsDataURL(blob);
  //   })
  // }

  getBase64ImageFromUrl(imageUrl): Observable<any> {
    return this.http.get(imageUrl, { 
      responseType: 'blob' })
    .pipe(
      switchMap(blob => {
        return this.getImage(blob);
      }),
      catchError(error => {
        return of(null);
      })
    )
  }

  getImage(blob): Observable<string> {
    const reader = new FileReader();
    reader.readAsDataURL(blob);

    return new Observable((obs) => {
      reader.onload = () => {
        if( !reader ||!reader?.result) {
          obs.error('https://swiperjs.com/demos/images/nature-1.jpg');
        }
        obs.next(reader.result as string);
        obs.complete();
      }
    })
  }

  private parseName(input) {
    let fullName = input || "";
    let result = {};

    if (fullName.length > 0) {
        const nameTokens = fullName.match(/[Α-ΩΊΪΌΆΈΎΫΉΏ][α-ωίϊΐόάέύϋΰήώ]+|[Α-ΩΊΪΌΆΈΎΫΉΏ][α-ωίϊΐόάέύϋΰήώ]+/g) || [];
        if (nameTokens.length > 3) {
            result['firstName'] = nameTokens.slice(0, 2).join(' ');
        } else {
            result['firstName'] = nameTokens.slice(0, 1).join(' ');
        }

        if (nameTokens.length > 2) {
            result['lastName'] = nameTokens.slice(-2, -1).join(' ');
            result['secondLastName'] = nameTokens.slice(-1).join(' ');
        } else {
            result['lastName'] = nameTokens.slice(-1).join(' ');
            result['secondLastName'] = "";
        }
    }
    return result;
  }

  private setUserData(userData: AuthResponseData): void {
    let user: User;
    if (userData) {
      user = new User(
        userData.id,
        userData.email,
        userData.points,
        {
          firstname: userData.fullName.firstName,
          lastname: userData.fullName.lastName
        },
        userData.phone,
        userData.image,
        userData.token
      );
    }
 
    this._user.next(user);
    // this.autoLogout(user.tokenDuration);
    if (user) {
      this.storeAuthData(user);
    }
  }
  
  private storeAuthData(user: User): void {
    const data = {
      userId: user.id,
      token: user.token,
      email: user.email,
      points: user.points,
      fullname: user.fullname,
      phone: user.phone,
      image: user.image,
    };
    this.storage.set('authData', data); // to theloume gia to autologin
    
    if (this.loader) {
      this.loader = null;
      this.loadingCtrl.dismiss();
    }
    
  }

  //prosorina giati apo tiw 22/10/21 den douleue to endpoint
  // autosetAuthData() {
  //   const data = {
  //     userId: 1,
  //     token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
  //     email: 'nondas90@gmail.com',
  //     points: 2000,
  //     fullname: {
  //       firstname: 'Epameinondas',
  //       lastname: 'Theodoropoulos'
  //     },
  //     phone: this.phoneBackEnd,
  //     image: "https://swiperjs.com/demos/images/nature-6.jpg"
  //   };
  //   this.storage.set('authData', data); 
  // }

  updateUserInfo(newUserInfo): void {
    from(this.storage.get('authData'))
    .subscribe(storedData => {
      if(!storedData) {
        return of(null);
      }

      let userNewMappedData: AuthResponseData = {
        id: storedData.userId, 
        email: newUserInfo.email, 
        token: storedData.token, 
        points: storedData.points, 
        fullName: {
          firstName: newUserInfo.firstName, 
          lastName: newUserInfo.lastName 
        },
        phone: newUserInfo.phone, 
        image: newUserInfo.image
      }

      this.setUserData(userNewMappedData);
    });
  }

  updatePhone(newPhone: IonIntlTelInputModel): void {
    from(this.storage.get('authData'))
    .subscribe(storedData => {
      if(!storedData) {
        return of(null);
      }
      let userNewMappedData: AuthResponseData = {
        id: storedData.userId, 
        email: storedData.email, 
        token: storedData.token, 
        points: storedData.points, 
        fullName: storedData.fullname,
        phone: newPhone, 
        image: storedData.image
      }

      this.setUserData(userNewMappedData);
    });
  }

  updatePoints(newPoints: number) {
    from(this.storage.get('authData'))
    .subscribe(storedData => {
      if(!storedData) {
        return of(null);
      }
      let userNewMappedData: AuthResponseData = {
        id: storedData.userId, 
        email: storedData.email, 
        token: storedData.token, 
        points: newPoints, 
        fullName: storedData.fullname,
        phone: storedData.phone, 
        image: storedData.image
      }

      this.setUserData(userNewMappedData);
    });
  }

  async showErrorToast(): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: `Δεν κατάφερε να γίνει σύνδεση στον λογαριασμό σας`,
      duration: 1000,
      color: 'danger'
    })
    await toast.present();
  }

  ngOnDestroy() {
    // if(this.activeLogoutTimer)
    // {
    //   clearTimeout(this.activeLogoutTimer);
    // }
  }
}
