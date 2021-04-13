import { Stars } from "./stars.model";

export class Ratings {
    constructor(
        public id: string,
        public onoma: string,
        public stars: Stars[],
        public description: string,
        public date: Date
    ){}
}