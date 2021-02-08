export class Pageable<T> {
    constructor(public results: T, public totalRecords: number) {
    }
}
