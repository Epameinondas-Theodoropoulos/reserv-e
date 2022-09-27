export interface GoogleData {
    email: string;
    serverAuthCode:  string;
    firstName: string;
    lastName: string;
    image: string;
    authentication: {
        accessToken: string;
        idToken: string;
    }
    role: string;
}
