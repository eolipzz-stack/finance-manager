import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { appConfig } from './app.config';

const transactionsUrl = 'http://localhost:3000/api/transactions';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...appConfig.providers, provideHttpClientTesting()],
    })
      .compileComponents();
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(transactionsUrl).flush([]);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toBe('Finance Manager');
  });

  it('should filter the rows and preserve the overall balance', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(transactionsUrl).flush([
      { _id: '1', description: 'Pagamento', type: 'income', category: 'Trabalho', amount: 100, date: '2026-11-30' },
      { _id: '2', description: 'Mercado', type: 'expense', category: 'Compras', amount: 20, date: '2026-11-30' },
      { _id: '3', description: 'Farmácia', type: 'expense', category: 'Compras', amount: 10, date: '2026-11-30' },
    ]);
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const categoryFilter = compiled.querySelector<HTMLSelectElement>('select:not([name])')!;
    expect(Array.from(categoryFilter.options, option => option.value))
      .toEqual(['', 'Trabalho', 'Compras']);
    expect(compiled.querySelectorAll('tbody .category-0')).toHaveLength(1);
    expect(compiled.querySelectorAll('tbody .category-1')).toHaveLength(2);

    categoryFilter.value = 'Compras';
    categoryFilter.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(compiled.querySelectorAll('tbody tr')).toHaveLength(2);
    expect(compiled.querySelector('tbody')?.textContent).not.toContain('Pagamento');
    expect(compiled.querySelector('strong')?.textContent).toContain('70,00');
  });
});
