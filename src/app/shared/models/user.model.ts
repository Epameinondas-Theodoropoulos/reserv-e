export class User {
    constructor(
        public id: number,
        public email: string,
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