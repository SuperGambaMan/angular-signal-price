import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('crea el componente', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('demuestra el fallo: brokenTotal queda en 0 si el flag no es signal', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app.brokenTotal()).toBe(0);

    app.plus();

    expect(app.legacyAutoUpdate).toBe(true);
    expect(app.quantity()).toBe(2);
    expect(app.brokenTotal()).toBe(0);
  });

  it('recalcula total cuando autoUpdate es signal', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app.total()).toBe(0);

    app.plus();

    expect(app.autoUpdate()).toBe(true);
    expect(app.total()).toBe(200);
  });
});
