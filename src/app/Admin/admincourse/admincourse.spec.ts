import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Admincourse } from './admincourse';

describe('Admincourse', () => {
  let component: Admincourse;
  let fixture: ComponentFixture<Admincourse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Admincourse],
    }).compileComponents();

    fixture = TestBed.createComponent(Admincourse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
