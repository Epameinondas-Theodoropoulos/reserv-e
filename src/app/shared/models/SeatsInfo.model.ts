export interface SeatsInfo {
    id: string;
    people: string;
    minPrice: number;
    available: {
        fromImg: string;
        isAvailable: boolean;
    };
}