import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoEncontrada } from './no-encontrada';
import { provideRouter } from '@angular/router';

describe('NoEncontrada', () => {
  let component: NoEncontrada;
  let fixture: ComponentFixture<NoEncontrada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoEncontrada],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NoEncontrada);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
