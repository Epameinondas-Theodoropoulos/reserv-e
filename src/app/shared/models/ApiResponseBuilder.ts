import { ApiResponse } from './ApiResponse';
import { BackendError } from './BackendError';

export class ApiResponseBuilder<T> {
    private readonly _apiResponse: ApiResponse<T>;

    constructor() {
        this._apiResponse = {
            data: undefined,
            errors: undefined
        };
    }

    data(data: T): ApiResponseBuilder<T> {
        this._apiResponse.data = data;
        return this;
    }

    errors(errors: BackendError[]): ApiResponseBuilder<T> {
        this._apiResponse.errors = errors;
        return this;
    }

    build(): ApiResponse<T> {
        return this._apiResponse;
    }

}