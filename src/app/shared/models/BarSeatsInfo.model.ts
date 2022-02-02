export interface BarReservedSeatsInfo {
    infoId: string;
    isAvailable: boolean; // oso tha ginetai kratisi tha meionete o arithmos tous ;i tha mporei na tis meiwnei o idioktitis. Opote otan midenistei tha ftasei sto 0
}

export interface BarReservedSeats {
    reservedSeatsInfo: BarReservedSeatsInfo[];
}