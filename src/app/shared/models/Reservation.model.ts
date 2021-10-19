export interface Reservation {
    fullname: string;
    phone: string;
    couponcode: string; //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
    pointsburned: number;
    discount: string;
    companyId: number;
    wishDate: Date;
    quantity: number;
    price: number;
    people: number;
    comment: string;
    dealId: number;
    id?: number;
}