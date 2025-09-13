import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromotionAdd } from './promotion-add';

describe('PromotionAdd', () => {
  let component: PromotionAdd;
  let fixture: ComponentFixture<PromotionAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromotionAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PromotionAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
