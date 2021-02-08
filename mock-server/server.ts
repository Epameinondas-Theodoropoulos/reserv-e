import jsonServer from 'json-server';
import { delay as delayMiddleware } from './middlewares/delay';
import mockData from './resources/endPoints';
import {ApiResponseBuilder} from '../src/app/shared/models/ApiResponseBuilder';
import {CustomsOfficeResource} from './resources/CustomsOfficeResource';
import {DataSourceExampleResource} from './resources/DataSourceExampleResource';
import { Pageable } from '../src/app/shared/models/Pageable';

const server = jsonServer.create();
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(delayMiddleware);
const router = jsonServer.router(mockData);
// const data = jsonServer.router(dataSourceData);

// We using the one bundled with json-server
server.use(jsonServer.bodyParser);

server.use(
    jsonServer.rewriter(
        {
            '/club-e/*': '/$1',
        }
    )
);

DataSourceExampleResource.endPoints((server));
CustomsOfficeResource.endPoints((server));


server.use(router);

// @ts-ignore
// we override the response body of json server
router.render = (req, res) => {

    if (Array.isArray(res.locals.data)) {
        let totalCount = res.getHeaders()['x-total-count'];
        if (!totalCount) {
            totalCount = res.locals.data.length;
        }
        res.jsonp(new ApiResponseBuilder<Pageable<[]>>()
            .data(new Pageable(res.locals.data, totalCount)).build());
    } else {
        res.jsonp(new ApiResponseBuilder<any>()
            .data(res.locals.data).build());
    }
};

const pousMockServerPort = 5000;

server.listen(pousMockServerPort, () => {
    console.log('JSON Server is running Open the browser at http://localhost:' + pousMockServerPort);
});
