import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReturntypelistComponent } from './returntypelist.component';

describe('ReturntypelistComponent', () => {
  let component: ReturntypelistComponent;
  let fixture: ComponentFixture<ReturntypelistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReturntypelistComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReturntypelistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
