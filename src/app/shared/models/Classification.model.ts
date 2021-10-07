import { ClassificationEnum, StarsClassificationEnum } from "./enums.model";

export interface Classification {
    value: ClassificationEnum;
    label: string;
  }

  export interface ClassificationStars {
    value: StarsClassificationEnum;
    label: string;
  }