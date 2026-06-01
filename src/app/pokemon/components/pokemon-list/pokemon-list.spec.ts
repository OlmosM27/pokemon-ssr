import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokemonList } from './pokemon-list';
import { SimplePokemon } from '../../interfaces';
import { provideRouter } from '@angular/router';

const mockPokemonList: SimplePokemon[] = [
  {
    name: 'gastly',
    id: '92',
  },
  {
    name: 'haunter',
    id: '93',
  },
  {
    name: 'gengar',
    id: '94',
  },
];

const mockEmptyList: SimplePokemon[] = [];

describe('PokemonList', () => {
  let component: PokemonList;
  let fixture: ComponentFixture<PokemonList>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PokemonList],
      providers: [provideRouter([])],
    });

    fixture = TestBed.createComponent(PokemonList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('pokemon', mockPokemonList);
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it(`should render the pokemon list`, () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('pokemon-card');
    expect(cards.length).toBe(mockPokemonList.length);
  });

  it(`should render "No hay Pokemon" when list is empty`, () => {
    fixture.componentRef.setInput('pokemon', mockEmptyList);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const message = compiled.querySelector('div.col-span-5');
    expect(message?.textContent).toBe('No hay Pokemon');
  });
});
