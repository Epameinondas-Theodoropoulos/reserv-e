import { Application } from 'express';
import { DataSourceExampleService } from '../services/DataSourceExampleService';
// import { ApiResponseBuilder } from '../../src/app/shared/models/ApiResponseBuilder';
// import { DataSourceExampleModel } from '../../src/app/shared/models/dataSourceExample.model';
export class DataSourceExampleResource {
    static endPoints(server: Application): void {

        const dataSource = DataSourceExampleService.getDataSource(28);

        // get proofs
        server.get('/datasource', (req, res, next) => {
            //res.jsonp(new ApiResponseBuilder<DataSourceExampleModel[]>().data(dataSource).build());
            // // let json server handle the request
            next();
        });

        server.post('/datasource/*', (req, res, next) => {
            res.sendStatus(404);
        });

        server.post('/*', (req, res, next) => {
            res.sendStatus(404);
        });
    }
}
