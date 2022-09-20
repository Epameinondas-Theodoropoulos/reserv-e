import { Injectable, OnDestroy } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { BehaviorSubject, from, of } from "rxjs";
import { User } from "../shared/models/user.model";
import { map, switchMap, take, tap } from "rxjs/operators";
import { ApplicationHttpClient } from "../shared/services/base-data.service";
import { StorageService } from "../shared/services/storage.service";
import { faUserGraduate } from "@fortawesome/free-solid-svg-icons";
import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { User as GoogleUser} from "@codetrix-studio/capacitor-google-auth/dist/esm/definitions";
import { FacebookLoginPlugin } from '@capacitor-community/facebook-login';
import { GoogleAuth } from "@codetrix-studio/capacitor-google-auth";


export interface AuthResponseData {
  // kind: string;
  token: string;
  email: string;
  // refreshToken: string;
  id: number;
  points:number;
  fullname: {
    firstname: string;
    lastname: string
  },
  phone: IonIntlTelInputModel;
  image: string;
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
  // private activeLogoutTimer: any;

  get FACEBOOK_PERMISSIONS() {
    return this._FACEBOOK_PERMISSIONS;
  }

  get isLogedWithGoogle() {
    return this._isLogedWithGoogle;
  }

  get isLogedWithFacebook() {
    return this._isLogedWithFacebook;
  }

  get userIsAuthneticated() {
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

  get userId() {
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

  get token()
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

  get points() {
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

  get fullname() {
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

  get email() {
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

  get phone() {
    return this._user.asObservable().pipe(
      map(user => {
        if(user) {
          // let phoneBackEnd: IonIntlTelInputModel = {
          //   dialCode: '+30',
          //   internationalNumber: '+306970564560',
          //   isoCode: 'gr',
          //   nationalNumber: '6970564560'
          // }
          return user.phone;
        } else {
          return null;
        }
      })
    )
  }

  get image() {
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
    private storage: StorageService
    ) {}

  autoLogin(guard?: string) {
    //to from pairnei ena promise kai thn akouei kai thn metatrepei se ena observable
    return from(this.storage.get('authData'))
    .pipe(
      switchMap(storedData => {
        if(!storedData) {
          return of(null);
        }
        const request = {
          id: storedData.userId,
          token: storedData.token
        }
        return of(true)
        // return this.appHttpClient.post(environment.endpoints.auth.autologin, request)
        .pipe(map((userData: any) => {
          
          // const storedData: AuthResponseData = {
          //   id: userData.id,
          //   email: userData.email,
          //   token: userData.token,
          //   points: userData.points,
          //   fullname: {
          //     firstname: userData.firstname,
          //     lastname: userData.lastname
          //   },
          //   phone: userData.phone
          // }
          // return storedData;
          return true; //prosorina giati apo tiw 22/10/21 den douleue to endpoint
        }))
      }),
      //I will need the map operator to convert that data I'm extracting from the storage to something I can use for actually creating a user object
      map(storedData => {
        if(!storedData) {
          return null;
        }

        // const user = new User(
        //   storedData.id,
        //   storedData.email,
        //   storedData.points,
        //   storedData.fullname,
        //   storedData.phone,
        //   storedData.token,
        // );
        //prosorina giati apo tiw 22/10/21 den douleue to endpoint
        let phoneBackEnd: IonIntlTelInputModel = {
          dialCode: '+30',
          internationalNumber: '+306970564560',
          isoCode: 'gr',
          nationalNumber: '6970564560'
        };
        const user = new User(
          1,
          'nondas90@gmail.com',
          2000,
          {
            firstname: 'Epameinondas',
            lastname: 'Theodoropoulos'
          },
          phoneBackEnd,
          storedData.image,
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38'
        );
        return user;
      }),
      tap((user: User) => {
        if(user) {
          this._user.next(user);
          this.storeAuthData(user);
          // this.autoLogout(user.tokenDuration);
        }
      }),
      map(user => {
        if(guard === 'AuthGuard') {
            return true;
        }
        return !!user;
      })
    );
  }

  
/*private autoLogout(duration: number)
  {
    if(this.activeLogoutTimer)
    {
      clearTimeout(this.activeLogoutTimer);
    }
    this.activeLogoutTimer = setTimeout(() => {
      this.logout();
    }, duration);
  }
*/
  


  login(credentials: {username, password}) {
    // twra epeidh tha kanoyme kanoniko login tha to valoyme se allo shmeio
    this._userIsAuthneticated = true;
    const request = credentials
    // {
    //   "username":"simple",
    //   "password":"gala!@222"
    // }
    this.autosetAuthData(); //prosorina giati apo tiw 22/10/21 den douleue to endpoint
    return this.appHttpClient.post(environment.endpoints.auth.login, request)
    .pipe(
      map((userData: any) => {
        let userMappedData: AuthResponseData = {
          id: userData.id,
          email: userData.email,
          token: userData.token,
          points: userData.points,
          fullname: {
            firstname: userData.firstname,
            lastname: userData.lastname
          },
          phone: userData.phone,
          image: userData.image
        }
        return userMappedData;
      }),
      tap(this.setUserData.bind(this))
    )
  }

  logout() {
    if(this._isLogedWithFacebook) {
      this.logoutFacebook();
    } else if(this._isLogedWithGoogle) {
      this.logoutGoogle();
    }
    return this.appHttpClient.get(environment.endpoints.auth.logout)
      .pipe(
        tap(resp => {
          this._userIsAuthneticated = false;
          this._user.next(null)
          this.storage.remove('authData');
        })
      )
  }

  async logoutFacebook() {
    await this.fbLogin.logout();
  }

  async logoutGoogle() {
    await GoogleAuth.signOut();
  }

  
  signup(credentials: {email, password, firstname, lastname}) {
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
            fullname: {
              firstname: userData.firstname,
              lastname: userData.lastname
            },
            phone: userData.phone,
            image: userData.image
          }
          return userMappedData;
        }),
        tap(this.setUserData.bind(this)) //tap into that observable chaing and execute some code
      );
  }

  deleteAccount() {
    
  }

  loginFacebook(userId: string, token: string) {
    return this.appHttpClient.getFacebook(userId, token)
    .pipe(
      map((resp: any) => {
        console.table(resp)
        const parseName: any = this.parseName(resp.name);
        const credentials = {
          email: resp.email,
          firstname: parseName.firstName,
          lastname: parseName.lastName,
          token: token,
          image: resp.picture.data.url
        }
        this._isLogedWithFacebook = true;
        return credentials;
      }),
      switchMap(credentials => {
        return this.signupFacebook(credentials);
      })
    )
  }

  loginGoogle(user: GoogleUser) {
    
    const parseName: any = this.parseName(user.name);
    const credentials = {
      authentication: {
        accessToken: user.authentication.accessToken,
        idToken: user.authentication.idToken
      },
      email: user.email,
      firstname: parseName.firstName,
      lastname: parseName.lastName,
      serverAuthCode: user.serverAuthCode,
      image: user.imageUrl
    }
    console.log(credentials)
    this._isLogedWithGoogle = true;
    return this.signupGoogle(credentials);
  }

  signupGoogle(credentials: {authentication: {accessToken: string, idToken: string}, email: string, firstname: string, lastname: string, serverAuthCode: string, image: string}) {
    credentials['role'] = 'simpleUser';
    const request = credentials;
    console.log('Google Credentials: ', credentials);

    return from (this.getBase64ImageFromUrl(credentials.image)
    .catch(err => console.error(err))
    ).pipe(
      switchMap((base64Image) => {
        const image: string = base64Image ? base64Image : 'https://swiperjs.com/demos/images/nature-1.jpg';
        // return this.appHttpClient.post(environment.endpoints.auth.googleRegister, request )
        return of(true)
        .pipe(
          map((userData: any) => {
            let phoneBackEnd: IonIntlTelInputModel = {
              dialCode: '+30',
              internationalNumber: '+306970564560',
              isoCode: 'gr',
              nationalNumber: '6970564560'
            };

            let userMappedData: AuthResponseData = {
              id: 389, //userData.id, mexri na ftiaxtei
              email: credentials.email, //pros to paron . kanonika to pairnoume apo to backend
              token: credentials.authentication.accessToken, //pros to paron . kanonika to stelnoume gia epivevaisi sto backend
              points: 2000, //userData.points, mexri na ftiaxtei
              fullname: {
                firstname: credentials.firstname, //kanonika to pairnoume apo to backend
                lastname: credentials.lastname //kanonika to pairnoume apo to backend
              },
              phone: phoneBackEnd,//userData.phone mexri na ftiaxtei,
              image: image//"https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c" ////userData.image mexri na ftiaxtei,
            }
            return userMappedData;
          }),
          tap(this.setUserData.bind(this)) //tap into that observable chain and execute some code
        );
      })
    )


  }

  signupFacebook(credentials: {email: string, firstname: string, lastname: string, token: string, image: string}) {
    credentials['role'] = 'simpleUser';
    const request = credentials;
    console.log("Facebook Credentials: ", credentials)

    // return this.appHttpClient.post(environment.endpoints.auth.facebookRegister, request )
    return of(true)
    .pipe(
      map((userData: any) => {
        let phoneBackEnd: IonIntlTelInputModel = {
          dialCode: '+30',
          internationalNumber: '+306970564560',
          isoCode: 'gr',
          nationalNumber: '6970564560'
        };

        let userMappedData: AuthResponseData = {
          id: 345, //userData.id, mexri na ftiaxtei
          email: credentials.email, //pros to paron . kanonika to pairnoume apo to backend
          token: credentials.token, //pros to paron . kanonika to stelnoume gia epivevaisi sto backend
          points: 2000, //userData.points, mexri na ftiaxtei
          fullname: {
            firstname: credentials.firstname, //kanonika to pairnoume apo to backend
            lastname: credentials.lastname //kanonika to pairnoume apo to backend
          },
          phone: phoneBackEnd, //userData.phone mexri na ftiaxtei
          image: credentials.image//"https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c" ////userData.image mexri na ftiaxtei,
        }
        return userMappedData;
      }),
      tap(this.setUserData.bind(this)) //tap into that observable chain and execute some code
    );
  }

  async getBase64ImageFromUrl(imageUrl) {
    let res = await fetch(imageUrl);
    let blob = await res.blob();
  
    return new Promise<string>((resolve, reject) => {
      let reader  = new FileReader();
      reader.addEventListener("load", () => {
          resolve(reader.result as string);
      }, false);
  
      reader.onerror = () => {
        return reject(this);
      };
      reader.readAsDataURL(blob);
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

  private setUserData(userData: AuthResponseData) {
    const user = new User(
      userData.id,
      userData.email,
      userData.points,
      userData.fullname,
      userData.phone,
      userData.image,
      userData.token
    ); 
    
    // const user = new User(
    //   1,
    //   'nondas90@gmail.com',
    //   2000,
    //   {
    //     firstname: 'Epameinondas',
    //     lastname: 'Theodoropoulos'
    //   },
    //   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
    //   '6970564560'
    // ); //prosoroina giati apo 22/10/21 den douleuei to endpoint

    this._user.next(user);
    // this.autoLogout(user.tokenDuration);
    this.storeAuthData(user);
  }
  
  private storeAuthData(user: User)
  {
    const data = {
      userId: user.id,
      token: user.token,
      email: user.email,
      points: user.points,
      fullname: user.fullname,
      phone: user.phone,
      image: user.image
    };
    this.storage.set('authData', data); // to theloume gia to autologin
  }

  //prosorina giati apo tiw 22/10/21 den douleue to endpoint
  autosetAuthData() {
    let phoneBackEnd: IonIntlTelInputModel = {
      dialCode: '+30',
      internationalNumber: '+306970564560',
      isoCode: 'gr',
      nationalNumber: '6970564560'
    };
    const data = {
      userId: 1,
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
      email: 'nondas90@gmail.com',
      points: 2000,
      fullname: {
        firstname: 'Epameinondas',
        lastname: 'Theodoropoulos'
      },
      phone: phoneBackEnd,
      image: "https://swiperjs.com/demos/images/nature-6.jpg"
    };
    this.storage.set('authData', data); 
  }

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
        fullname: {
          firstname: newUserInfo.firstname, 
          lastname: newUserInfo.lastname 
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
        fullname: storedData.fullname,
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
        fullname: storedData.fullname,
        phone: storedData.phone, 
        image: storedData.image
      }

      this.setUserData(userNewMappedData);
    });
  }

  ngOnDestroy()
  {
    // if(this.activeLogoutTimer)
    // {
    //   clearTimeout(this.activeLogoutTimer);
    // }
  }
}
