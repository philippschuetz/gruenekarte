import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AddShareLinkDialogComponent} from './add-share-link-dialog.component';

describe('AddShareLinkDialogComponent', () => {
  let component: AddShareLinkDialogComponent;
  let fixture: ComponentFixture<AddShareLinkDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddShareLinkDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddShareLinkDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
