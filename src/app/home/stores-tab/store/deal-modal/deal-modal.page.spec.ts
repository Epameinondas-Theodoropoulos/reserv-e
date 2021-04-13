import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { DealModalPage } from './deal-modal.page';

describe('DealModalPage', () => {
  let component: DealModalPage;
  let fixture: ComponentFixture<DealModalPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DealModalPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(DealModalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
