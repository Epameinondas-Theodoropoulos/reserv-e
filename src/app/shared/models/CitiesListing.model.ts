
export interface CitiesListing {
    currentCity: {
        id: number;
        name: string;
    },
    cities: {
        id: number;
        name: string;
    }[];
}