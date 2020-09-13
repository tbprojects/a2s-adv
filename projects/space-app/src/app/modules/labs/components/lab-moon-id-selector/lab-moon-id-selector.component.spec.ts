import { MoonsService } from 'space-api/services';
import { of } from 'rxjs';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabMoonIdSelectorComponent } from './lab-moon-id-selector.component';

describe('LabMoonIdSelectorComponent', () => {
  let component: LabMoonIdSelectorComponent;
  let fixture: ComponentFixture<LabMoonIdSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        {
          provide: MoonsService,
          useValue: { getMoons: () => of([]), getMoonName: () => of('Test moon') },
        },
      ],
      imports: [LabMoonIdSelectorComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LabMoonIdSelectorComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
