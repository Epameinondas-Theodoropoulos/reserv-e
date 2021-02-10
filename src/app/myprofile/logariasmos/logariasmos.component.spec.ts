import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { LogariasmosComponent } from './logariasmos.component';

describe('LogariasmosComponent', () => {
  let component: LogariasmosComponent;
  let fixture: ComponentFixture<LogariasmosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LogariasmosComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(LogariasmosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
