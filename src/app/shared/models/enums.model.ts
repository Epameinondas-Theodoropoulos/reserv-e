export enum ClassificationEnum {
    default = 1,
    minimum = 2,
    distance = 3,
    rating = 4
}

export enum StoreTypeIdEnum {
    clubs = 1,
    rakadika = 2,
    liveStages = 3,
    bar = 4,
    clubsWithPlan = 5,
    barWithPlan = 6
}

export enum ErrorCodesEnum {
    USR_01 = 'USR_01',
    USR_02 = 'USR_02',
    OPTIONAL_AUTHORISATION = 'OPTIONAL_AUTHORISATION',
    UNAUTHORIZED_USER = 'UNAUTHORIZED_USER',
    UNAUTHORIZED = 'Unauthorized',
    NO_PLACE_FOUND = 'NO_PLACE_FOUND',
    NO_CONNECTION_ESTABILISHED = 'NO CONNECTION ESTABILISHED',
    NOT_FOUND = 'NOT_FOUND',
    NO_AVAILABILITY = 'NO_AVAILABILITY'
}

export enum ServerRespEnum {
    SUCCESS = 'success',
    NOT_SUCCESS = 'not-success'
}

export enum CountersEnum {
    PlusPeople = 'plusPeople',
    MinusPeople = 'minusPeople',
    PlusBottle ='plusBottle'
}

export enum DetailsTextEnum {
    CANCELATION_AND_CHANGE = 'Ακύρωση/Αλλαγή Κράτησης',
    RULES_OF_STORE = 'Όροι μαγαζιού'
}

export enum DetailTypeEnum {
    entairainment = 1,
    service = 2,
    place = 3,
    quality = 4
}

export enum StarsClassificationEnum {
    default = 1,
    MoreStars = 2,
    LessStars = 3,
}

export enum TabsEnum {
    PROFILE = 'profile-tab',
    RESERVATIONS = 'reservations-tab',
    STORES = 'stores-tab',
    NOTIFICATIONS = 'notifications-tab'
}

export enum LiveStagesChoicesEnum {
    PEOPLE = 'people',
    SEAT = 'seat'
}

export enum ReservationSegmentEnum {
    VALID = 'valid',
    CANCEL = 'cancel'
}

// export enum BarPlacesEnum {
//     INSIDE = 'Εωτερικός χώρος',
//     OUT = 'Έξωτερικός χώρος',
//     ROOF = 'Ταράτσα',
//     YARD = 'Αυλή',
//     GARDEN = 'Κήπος'
// }

export enum BarSeatsNameEnum {
    STAND = 'Στάντ',
    SOFA = 'Καναπές',
    TABLE = 'Τραπέζι',
    BARSEAT = 'Πάσο Bar',
    ROUNDTABLE = 'Στρογγυλό Τραπέζι'
}
