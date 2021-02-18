export interface Store {
    id: number,
    name: string,
    icon: string,
    banner: string,
    ratings: {
        stars: number,
        peopleNum: number
    },
    minimumOrder: string,
    party: boolean,
    deals: boolean,
    offer: boolean,
    description: string,
    program: string[]
}