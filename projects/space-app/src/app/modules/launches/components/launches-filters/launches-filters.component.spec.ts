import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaunchesFiltersComponent } from './launches-filters.component';

describe('LaunchesFilters', () => {
  let component: LaunchesFiltersComponent;
  let fixture: ComponentFixture<LaunchesFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaunchesFiltersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LaunchesFiltersComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('params', { sort: 'id', order: 'ASC', query: '' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit filters when the search input changes', async () => {
    const onParamsChange = vi.fn();
    component.paramsChange.subscribe(onParamsChange);
    const queryInput = fixture.nativeElement.querySelector('#query-control') as HTMLInputElement;

    queryInput.value = 'Falcon';
    queryInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(onParamsChange).toHaveBeenCalledExactlyOnceWith({ sort: 'id', order: 'ASC', query: 'Falcon' });
  });

  it('should not echo parameters received from the parent', async () => {
    const onParamsChange = vi.fn();
    component.paramsChange.subscribe(onParamsChange);

    fixture.componentRef.setInput('params', { sort: 'rocketName', order: 'DESC', query: 'Heavy' });
    await fixture.whenStable();

    expect(onParamsChange).not.toHaveBeenCalled();
    expect((fixture.nativeElement.querySelector('#query-control') as HTMLInputElement).value).toBe('Heavy');
  });
});
