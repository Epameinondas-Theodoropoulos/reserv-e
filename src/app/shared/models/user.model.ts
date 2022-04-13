import { IonIntlTelInputModel } from "ion-intl-tel-input";

export class User {
    constructor(
        public id: number,
        public email: string,
        public points: number,
        public fullname: {
            firstname: string;
            lastname: string
        },
        public phone: IonIntlTelInputModel,
        public image: string,
        private _token: string,
        // private tokenExpirationDate: Date
    ){}

    get token ()
    {
        // if(!this.tokenExpirationDate || this.tokenExpirationDate <= new Date()) //mas dinei thn current hmerominia        
        // {
        //     return null;
        // }
        return this._token;
    }

    // get tokenDuration()
    // {
    //     if(!this.token)
    //     {
    //         return 0;
    //     }
    //     // // return 2000;
    //     // return this.tokenExpirationDate.getTime() - new Date().getTime() ;
    // }
}