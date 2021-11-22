import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { StoreStep2Page } from './store-step2.page';

describe('StoreStep2Page', () => {
  let component: StoreStep2Page;
  let fixture: ComponentFixture<StoreStep2Page>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StoreStep2Page ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(StoreStep2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
