import { Application } from 'express';
import { environment } from '../../src/environments/environment';
import { ReportService } from '../services/ReportService';

export class ReportResource {
    static endPoints(server: Application): void {

        server.post(environment.endpoints.store.favourite, (req, res, next) => {
            const countsResult = ReportService.leadTimeOfProcessingPresentations();
            res.jsonp(countsResult);
        });

        server.get(environment.endpoints.listing.musics, (req, res, next) => {
            res.jsonp('Active indeed');
        });

        server.get(environment.endpoints.shared.receiveLanguage + '/' + ':lang', (req, res, next) =>  {
            let language: string = req.params.lang as string;
            console.log(language)
            const lang = ReportService.getLAnguage(language);
            res.jsonp(lang);
        });

    }
}
