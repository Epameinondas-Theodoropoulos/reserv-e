import { Classification } from "./Classification.model";
import { MusicFilters } from "./music-filters.model";

export interface FiltersData {
    musicFilters: MusicFilters[];
    optionsFilters: {
        filters: string[];
        daySelection: number;
    };
    classification: Classification;
    numOfFilters: number;
}