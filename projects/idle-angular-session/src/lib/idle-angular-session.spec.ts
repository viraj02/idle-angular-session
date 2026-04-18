import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdleAngularSession } from './idle-angular-session';

describe('IdleAngularSession', () => {
  let component: IdleAngularSession;
  let fixture: ComponentFixture<IdleAngularSession>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdleAngularSession]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IdleAngularSession);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
