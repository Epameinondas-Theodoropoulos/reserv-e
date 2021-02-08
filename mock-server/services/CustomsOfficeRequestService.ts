import { CustomsOfficesModel } from '../../src/app/shared/models/customsOffices.model';

export class CustomsOfficeRequestService {

    static getCustomsOffice(): CustomsOfficesModel[] {
        return [
            {
                type: "A",
                CsrdCustomsOffice: [
                    {
                        number: "1" ,
                        Roles: ["1a", "2a", "3a"]
                    }
                ]
            },
            {
                type: "B",
                CsrdCustomsOffice: [
                    {
                        number: "2" ,
                        Roles: ["1b", "2b", "3b"]
                    }
                ]
            },
            {
                type: "C",
                CsrdCustomsOffice: [
                    {
                        number: "3" ,
                        Roles: ["1c", "2c", "3c"]
                    }
                ]
            },
            {
                type: "D",
                CsrdCustomsOffice: [
                    {
                        number: "4" ,
                        Roles: ["1d", "2d", "3d"]
                    }
                ]
            },
            {
                type: "E",
                CsrdCustomsOffice: [
                    {
                        number: "5" ,
                        Roles: ["1e", "2e", "3e"]
                    }
                ]
            },
        ];
    }

    static getCustomOffice(): CustomsOfficesModel {
        return CustomsOfficeRequestService.getCustomsOffice()[0];
    }
}
