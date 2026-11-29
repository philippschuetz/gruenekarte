import {ComponentFixture, TestBed} from '@angular/core/testing';

import {UpdateMarkerDialogComponent} from './update-marker-dialog.component';

describe('UpdateMarkerDialogComponent', () => {
  let component: UpdateMarkerDialogComponent;
  let fixture: ComponentFixture<UpdateMarkerDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMarkerDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateMarkerDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
