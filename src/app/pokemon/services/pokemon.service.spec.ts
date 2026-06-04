import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PokemonService } from './pokemon.service';
import { PokemonAPIResponse, SimplePokemon } from '../interfaces';

// ─── Fixtures ────────────────────────────────────────────────────────────────
const mockPokeApiResponse: PokemonAPIResponse = {
  count: 1302,
  next: 'https://pokeapi.co/api/v2/pokemon?offset=20&limit=20',
  previous: '',
  results: [
    {
      name: 'bulbasaur',
      url: 'https://pokeapi.co/api/v2/pokemon/1/',
    },
    {
      name: 'ivysaur',
      url: 'https://pokeapi.co/api/v2/pokemon/2/',
    },
  ],
};

const expectedPokemons: SimplePokemon[] = [
  { id: '1', name: 'bulbasaur' },
  { id: '2', name: 'ivysaur' },
];

const mockPokemon = {
  id: 94,
  name: 'gengar',
} as any;

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

describe('PokemonService', () => {
  let service: PokemonService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PokemonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // ── Creación ────────────────────────────────────────────────────────────
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // ── loadPage() ──────────────────────────────────────────────────────────
  describe('loadPage()', () => {
    it.each([
      { page: 1, offset: 0 },
      { page: 2, offset: 12 },
      { page: 5, offset: 48 },
    ])('should request offset=$offset for page $page', ({ page, offset }) => {
      service.loadPage(page).subscribe((pokemons) => {
        expect(pokemons).toEqual(expectedPokemons);
      });

      const req = httpMock.expectOne(`${BASE_URL}?limit=12&offset=${offset}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockPokeApiResponse);
    });

    it('should treat page 0 the same as page 1 (offset 0)', () => {
      service.loadPage(0).subscribe((pokemons) => {
        expect(pokemons).toEqual(expectedPokemons);
      });

      const req = httpMock.expectOne(`${BASE_URL}?limit=12&offset=0`);
      expect(req.request.method).toBe('GET');
      req.flush(mockPokeApiResponse);
    });

    it('should map pokemon URL to id correctly', () => {
      service.loadPage(1).subscribe((pokemons) => {
        expect(pokemons[0].id).toBe('1');
        expect(pokemons[1].id).toBe('2');
      });

      const req = httpMock.expectOne(`${BASE_URL}?limit=12&offset=0`);
      req.flush(mockPokeApiResponse);
    });

    it('should propagate HTTP errors', () => {
      service.loadPage(1).subscribe({
        next: () => {
          throw new Error('Should have failed');
        },
        error: (err) => {
          expect(err.status).toBe(500);
        },
      });

      const req = httpMock.expectOne(`${BASE_URL}?limit=12&offset=0`);
      req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
    });
  });

  // ── loadPokemon() ───────────────────────────────────────────────────────
  describe('loadPokemon()', () => {
    it.each([
      { identifier: '94', label: 'numeric ID' },
      { identifier: 'gengar', label: 'name' },
    ])('should load pokemon by $label ("$identifier")', ({ identifier }) => {
      service.loadPokemon(identifier).subscribe((pokemon) => {
        expect(pokemon).toEqual(mockPokemon);
      });

      const req = httpMock.expectOne(`${BASE_URL}/${identifier}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockPokemon);
    });

    it('should propagate 404 error when pokemon is not found', () => {
      service.loadPokemon('94').subscribe({
        next: () => {
          throw new Error('Should have failed with 404');
        },
        error: (err) => {
          expect(err.status).toBe(404);
          expect(err.statusText).toBe('Not found - Pokemon not found');
        },
      });

      const req = httpMock.expectOne(`${BASE_URL}/94`);
      expect(req.request.method).toBe('GET');
      req.flush('404 error', { status: 404, statusText: 'Not found - Pokemon not found' });
    });
  });
});
