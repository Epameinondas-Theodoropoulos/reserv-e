import { BackendError } from './BackendError';

export interface ApiResponse<T> {
    data: T;
    errors: BackendError[];
}
