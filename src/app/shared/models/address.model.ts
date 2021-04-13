
import { Location } from './location.model';
export class Address {
    constructor(
    public streetName: string,
    public number: number,
    public postcode: number,
    public location: Location,
    public perioxi: string,
    ){}

}