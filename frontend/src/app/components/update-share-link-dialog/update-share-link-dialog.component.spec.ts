import {ComponentFixture, TestBed} from '@angular/core/testing';

import {UpdateShareLinkDialogComponent} from './update-share-link-dialog.component';

describe('UpdateShareLinkDialogComponent', () => {
  let component: UpdateShareLinkDialogComponent;
  let fixture: ComponentFixture<UpdateShareLinkDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateShareLinkDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateShareLinkDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
