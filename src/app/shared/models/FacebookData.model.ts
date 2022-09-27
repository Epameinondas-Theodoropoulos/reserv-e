export interface FacebookData {
    email: string;
    token: string;
    firstName: string;
    lastName: string;
    image: string;
    role: string;
}

export interface FacebookOriginData {
    birthday: string;
    email: string;
    id: string;
    name: string;
    picture:{
        data: {
            height: number;
            width: number;
            is_silhouette: boolean;
            url: string;
        }
    }
}