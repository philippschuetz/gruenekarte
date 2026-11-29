import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AddMarkerDialogComponent} from './add-marker-dialog.component';

describe('AddMarkerDialogComponent', () => {
  let component: AddMarkerDialogComponent;
  let fixture: ComponentFixture<AddMarkerDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMarkerDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddMarkerDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
