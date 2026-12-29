import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ShareLinkViewComponent} from './share-link-view.component';

describe('LoginViewComponent', () => {
  let component: ShareLinkViewComponent;
  let fixture: ComponentFixture<ShareLinkViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShareLinkViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ShareLinkViewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
