export class Deals {
    constructor(
        public id: number,
        public price: number,
        public description: string,
        public maxPeople: number,
        public quantity?: number
    ){}
}