import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmdialougeComponent } from './confirmdialouge.component';

describe('ConfirmdialougeComponent', () => {
  let component: ConfirmdialougeComponent;
  let fixture: ComponentFixture<ConfirmdialougeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmdialougeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ConfirmdialougeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
