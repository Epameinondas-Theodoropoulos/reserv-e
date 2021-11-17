import { Component, Injectable, OnDestroy, OnInit } from '@angular/core';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { LoadingController, MenuController, NavController, PickerController } from '@ionic/angular';
import { ReservationDetails } from 'src/app/shared/models/ReservationDetails.model';
import { Counters, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';
import { GetMonthViewArgs, MonthView, MonthViewDay } from 'calendar-utils';
import { RakadikaTime } from 'src/app/shared/models/RakadikaTime.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Days, StoresService } from 'src/app/shared/services/stores.service';

import {
  endOfWeek,
  addWeeks,
} from 'date-fns';
import { Subject, Subscription } from 'rxjs';
import {
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarView,
} from 'angular-calendar';
import { ListingStore } from 'src/app/shared/models/ListingStore.model';
import { ListingSchedule } from 'src/app/shared/models/ListingSchedule.model';
import { PickerOptions } from "@ionic/core";
import { PickerColumnOption, PickerColumn } from "@ionic/core";
import { ListingAddress } from 'src/app/shared/models/ListingAddress.model';
import { Deals } from 'src/app/shared/models/deals.model';
import { DealInfo } from 'src/app/shared/models/DealInfo.model';
import { StoreStepDealsService } from 'src/app/shared/services/store-step-deals.service';
import { StoreTabService } from 'src/app/generic-tabs/stores-tab/store-tab.service';

@Injectable()
export class StoreStepDealsPresenter {
    
}