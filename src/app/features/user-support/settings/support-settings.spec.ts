import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SupportSettings } from './support-settings';

describe('SupportSettings', () => {
  let component: SupportSettings;
  let fixture: ComponentFixture<SupportSettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportSettings],
    }).compileComponents();

    fixture = TestBed.createComponent(SupportSettings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
