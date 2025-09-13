import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackAdd } from './pack-add';

describe('PackAdd', () => {
  let component: PackAdd;
  let fixture: ComponentFixture<PackAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
