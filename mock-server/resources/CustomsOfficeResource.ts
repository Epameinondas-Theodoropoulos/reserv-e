import { Application } from 'express';
import { CustomsOfficeRequestService } from '../services/CustomsOfficeRequestService';
import { ApiResponseBuilder } from '../../src/app/shared/models/ApiResponseBuilder';
import { CustomsOfficesModel } from '../../src/app/shared/models/customsOffices.model';
export class CustomsOfficeResource {
    static endPoints(server: Application): void {

        const customsOffice = CustomsOfficeRequestService.getCustomsOffice();

        // get proofs
        server.get('/customs-office/', (req, res, next) => {
            res.jsonp(new ApiResponseBuilder<CustomsOfficesModel[]>().data(customsOffice).build());
        });

        // we return one proof
        // server.get('/proofs/:mrn', (req, res, next) => {

        //     const proof = ProofService.getProofByMrn(req.params.mrn, proofs);

        //     if (proof === undefined) {
        //         const errors = [
        //             {
        //                 code: 'POUS_PROOF_NOT_FOUND',
        //                 status: 'fail',
        //                 message: 'pous.proof.not-found',
        //                 description: 'Proof not found!'
        //             }
        //         ];
        //         console.log('Didn\'t find MRN ' + req.params.mrn);
        //         res.status(400).jsonp(new ApiResponseBuilder().errors(errors).build());
        //         return;
        //     }

        //     res.jsonp(new ApiResponseBuilder<Proof>().data(proof).build());
        // });

        // // we return one proof
        // server.post('/proofs/', (req, res, next) => {
        //     res.jsonp(new ApiResponseBuilder().data(req.body).build());
        // });

        server.post('/customs-office/*', (req, res, next) => {
            res.sendStatus(404);
        });

        server.post('/*', (req, res, next) => {
            res.sendStatus(404);
        });
    }
}
