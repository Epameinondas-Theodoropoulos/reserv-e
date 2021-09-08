import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { StoreStepDealsPage } from './store-step-deals.page';

describe('StoreStepDealsPage', () => {
  let component: StoreStepDealsPage;
  let fixture: ComponentFixture<StoreStepDealsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StoreStepDealsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(StoreStepDealsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
