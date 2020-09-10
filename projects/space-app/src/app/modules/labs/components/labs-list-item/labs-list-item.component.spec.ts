import { MoonsService } from 'space-api/services';
import { of } from 'rxjs';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabsListItemComponent } from './labs-list-item.component';

describe('LabsListItemComponent', () => {
  let component: LabsListItemComponent;
  let fixture: ComponentFixture<LabsListItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        {
          provide: MoonsService,
          useValue: { getMoons: () => of([]), getMoonName: () => of('Test moon') },
        },
      ],
      imports: [LabsListItemComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LabsListItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('lab', {
      id: null,
      details: { name: 'Test lab', autonomous: false, enableTags: false, moonId: null },
      equipments: [],
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
