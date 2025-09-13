import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromotionEdit } from './promotion-edit';

describe('PromotionEdit', () => {
  let component: PromotionEdit;
  let fixture: ComponentFixture<PromotionEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromotionEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PromotionEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
