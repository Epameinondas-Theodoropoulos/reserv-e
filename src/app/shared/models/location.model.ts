export class Location {
    constructor(
        public lat: number, 
        public lng: number
    ){}
}

export interface SubAreas {
    id: number;
    name: string;
    isChecked: boolean;
  }
  
  export interface Areas {
    id: number;
    name: string;
    subAreas?: SubAreas[] ;
    isChecked: boolean;
    indeterPerioxes: boolean;
    open: boolean;
  }
  
  export interface Cities {
    id: number;
    name: string;
    areas?: Areas[]
    isChecked: boolean;
    open: boolean;
  }
  
  export interface CitiesData {
    id: number;
    name:string
    Areas?: [
      {
        area: string;
        SubAreas?: string[]
      }
    ]
  }