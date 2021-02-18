import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { RakadikaPage } from './rakadika.page';

describe('RakadikaPage', () => {
  let component: RakadikaPage;
  let fixture: ComponentFixture<RakadikaPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RakadikaPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(RakadikaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
