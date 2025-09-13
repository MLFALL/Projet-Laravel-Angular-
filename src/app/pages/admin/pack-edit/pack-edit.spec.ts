import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackEdit } from './pack-edit';

describe('PackEdit', () => {
  let component: PackEdit;
  let fixture: ComponentFixture<PackEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
