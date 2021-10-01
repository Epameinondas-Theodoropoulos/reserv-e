import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ErrorReportPage } from './error-report.page';

describe('ErrorReportPage', () => {
  let component: ErrorReportPage;
  let fixture: ComponentFixture<ErrorReportPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ErrorReportPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
