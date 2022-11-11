export enum ClassificationEnum {
    default = 1,
    minimum = 2,
    distance = 3,
    rating = 4
}

export enum StoreTypeIdEnum {
    CLUBS = 1,
    RAKADIKA = 2,
    LIVESTAGES = 3,
    BARS = 4,
    BAR_CLUBS = 5,
    CLUBS_BARS = 6,
    LIVESTAGES_BARS = 7,
    BEACH_BARS = 8,
    BAR_RAKADIKA = 9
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
    default = 'DEFAULT',
    MoreStars = 'DESC',
    LessStars = 'ASC',
}

export enum TabsEnum {
    PROFILE = 'profile-tab',
    RESERVATIONS = 'reservations-tab',
    STORES = 'stores-tab',
    NOTIFICATIONS = 'notifications-tab'
}

export enum FloorPlanChoicesEnum {
    PEOPLE = 'people',
    SEAT = 'seat'
}

export enum ReservationSegmentEnum {
    VALID = 'valid',
    CANCEL = 'cancel'
}

export enum BarSeatsNameEnum {
    STAND = 'STAND',
    SOFA = 'SOFA',
    TABLE = 'TABLE',
    BARSEAT = 'BARSEAT',
    ROUNDTABLE = 'ROUNDTABLE',
    SUNBEDS = 'SUNBEDS',
    POUF = 'POUF',
    BED = 'BED'
}

export enum AboutEnum {
    WHAT_IS = 'about-whatis',
    HOW_WORKS = 'about-howWorks',
    FAQ = 'about-faq',
    TERM_OF_USE = 'about-termsOfUse',
    PRIVACY_POLICY = 'about-pivacyPolicy'
}

export enum NotificationTypeEnum {
    GENERAL = 'general',
    STORE = 'store'
}

export enum ChargeEnum {
    SIMPLE = 'simple',
    PRENIUM = 'prenium'
}

export enum UserEnum {
    STORE_USER = 'store-user',
    ADMIN_USER = 'admin-user',
    SIMPLE_USER = 'simple-user'
  }

  export enum TreatTypeEnum {
    BOTTLE = 1,
    JUG = 2,
    SHOTS = 3,
    SUBMARINES = 4,
    COCTAIL = 5,
    BEERS = 6,
    DRINK = 7,
    HOOKAH = 8
  }

  export enum BeverageTypeEnum {
    BOTTLE = 1,
    COCTAIL = 5,
    BEERS = 6,
    DRINK = 7,
    HOOKAH = 8
  }

  export enum MenuEnum {
    SIDE_DISHES = 1,
    SAUCE = 2,
    MAIN_DISH = 3,
    SALAD = 4,
    DRINKS = 5,
    VARIETIES = 6
  }