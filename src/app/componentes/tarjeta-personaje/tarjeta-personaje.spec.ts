import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaPersonaje } from './tarjeta-personaje';
import { provideRouter } from '@angular/router';

describe('TarjetaPersonaje', () => {
  let component: TarjetaPersonaje;
  let fixture: ComponentFixture<TarjetaPersonaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaPersonaje],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaPersonaje);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('personaje', {
      id: 1,
      nombre: 'Rick',
      estado: 'Alive',
      especie: 'Human',
      genero: 'Male',
      imagen: '',
      locacion: 'Tierra',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
