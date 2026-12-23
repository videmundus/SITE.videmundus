import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersLogsReport } from './users-logs-report';

describe('UsersLogsReport', () => {
  let component: UsersLogsReport;
  let fixture: ComponentFixture<UsersLogsReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersLogsReport],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersLogsReport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
