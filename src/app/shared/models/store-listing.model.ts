export class StoreListingModel {
    constructor(
        public id: string,
        public type:string,
        public name: string,
        public perioxi: string,
        public musicType: string[],
        public icon: string, //tha einai number
        public apostasi: number,
        public averageRating: number,
        public minimum: number, // timi mpoukali/atoma
        public optionsFilters: string[] //---> times: ['Deals', 'Προσφορά', ['Δευ','Τρι','Τετ','Πεμ','Παρ','Σαβ','Κυρ']]
    ){}
}