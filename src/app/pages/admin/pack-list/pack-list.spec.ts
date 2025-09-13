import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackList } from './pack-list';

describe('PackList', () => {
  let component: PackList;
  let fixture: ComponentFixture<PackList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
