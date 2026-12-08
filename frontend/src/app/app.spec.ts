import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Planner } from './planner/planner';

describe('Planner page', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '', component: Planner }])],
    });
  });

  it('opens by project for three months and can switch to people', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement!;

    expect(page.querySelector('h1')?.textContent).toBe('Planner');
    expect(page.querySelector('.months')?.children).toHaveLength(3);
    expect(page.querySelector('[aria-expanded="true"]')?.textContent).toContain('Customer Portal');

    page.querySelectorAll<HTMLButtonElement>('.view-controls button')[1].click();
    harness.detectChanges();
    expect(page.querySelectorAll('.timeline-row')).toHaveLength(6);
    expect(page.textContent).toContain('Mina S.');
  });
});
