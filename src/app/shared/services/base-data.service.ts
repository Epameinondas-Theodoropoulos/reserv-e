import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FacebookOriginData } from '../models/FacebookData.model';


export interface IRequestOptions {
    headers?: HttpHeaders;
    observe?: 'body';
    params?: HttpParams;
    reportProgress?: boolean;
    responseType?: 'json';
    withCredentials?: boolean;
    body?: any;
}

@Injectable({providedIn: 'root'})
export class ApplicationHttpClient {

    private api = environment.domain;
    // private api = environment.localBackend;

    // Extending the HttpClient through the Angular DI.
    public constructor(public http: HttpClient) {
    }

    /**
     * GET request
     * @param {string} endPoint it doesn't need / in front of the end point
     * @param {IRequestOptions} options options of the request like headers, body, etc.
     * @param {string} api use if there is needed to send request to different back-end than the default one.
     * @returns {Observable<T>}
     */
    public get<T>(endPoint: string, options?: IRequestOptions): Observable<T> {
        return this.http.get<T>(this.api + endPoint, options);
    }

    /**
     * POST request
     * @param {string} endPoint end point of the api
     * @param {Object} params body of the request.
     * @param {IRequestOptions} options options of the request like headers, body, etc.
     * @returns {Observable<T>}
     */
    public post<T>(endPoint: string, params: Object, options?: IRequestOptions): Observable<T> {
        return this.http.post<T>(this.api + endPoint, params, options);
    }

    public post2<T>(endPoint: string, params: Object, options?: IRequestOptions): Observable<T> {
        return this.http.post<T>(endPoint, params, options);
    }

    /**
     * PUT request
     * @param {string} endPoint end point of the api
     * @param {Object} params body of the request.
     * @param {IRequestOptions} options options of the request like headers, body, etc.
     * @returns {Observable<T>}
     */
    public put<T>(endPoint: string, params: Object, options?: IRequestOptions): Observable<T> {
        return this.http.put<T>(this.api + endPoint, params, options);
    }

    /**
     * DELETE request
     * @param {string} endPoint end point of the api
     * @param {IRequestOptions} options options of the request like headers, body, etc.
     * @returns {Observable<T>}
     */
    public delete<T>(endPoint: string, options?: IRequestOptions): Observable<T> {
        return this.http.delete<T>(this.api + endPoint, options);
    }

    public deleteWithParams<T>(endPoint: string, params: Object): Observable<T> {
        return this.http.request<T>('delete', this.api + endPoint, { body: params });
    }

    public transformParams(object: Object): HttpParams {
        let params = new HttpParams();
        Object.keys(object).forEach(key => {
            params = params.append(key, object[key])
        });
        return params;
    }

    public getAttachments(endPoint: string) {
        return this.api + endPoint;
    }

    public getFacebook(userId: string, token: string): Observable<FacebookOriginData> {
        const url = environment.endpoints.auth.facebookLogin.part1 + userId + environment.endpoints.auth.facebookLogin.part2 + token;
        return this.http.get<FacebookOriginData>(url);
    }

}
