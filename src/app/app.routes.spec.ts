import { provideRouter, Router } from '@angular/router';
import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { routes } from './app.routes';

import AboutPage from './pages/about/about-page';
import PricingPage from './pages/pricing/pricing-page';
import PokemonsPage from './pages/pokemons/pokemon-page';
import PokemonPageComponent from './pages/pokemon/pokemon-page.component';
import ContactPage from './pages/contact/contact-page';
import { pokemonResolver } from './pokemon/resolvers/pokemon.resolver';

describe('App Routes', () => {
  let router: Router;
  let location: Location;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);
  });

  it('should be defined', () => {
    expect(routes).toBeDefined();
  });

  describe('route definitions', () => {
    const EXPECTED_PATHS = [
      'about',
      'pokemon/page/:page',
      'pokemon/:id',
      'pricing',
      'contact',
      '**',
    ];

    it.each(EXPECTED_PATHS)('should have a route for "%s"', (path) => {
      const route = routes.find((r) => r.path === path);
      expect(route).toBeDefined();
    });

    it('should contain exactly 6 routes', () => {
      expect(routes.length).toBe(EXPECTED_PATHS.length);
    });
  });

  describe('loadComponent resolution', () => {
    it('should load AboutPage for "about"', async () => {
      const route = routes.find((r) => r.path === 'about')!;
      const mod = (await route.loadComponent!()) as any;
      expect(mod.default).toBe(AboutPage);
    });

    it('should load PricingPage for "pricing"', async () => {
      const route = routes.find((r) => r.path === 'pricing')!;
      const mod = (await route.loadComponent!()) as any;
      expect(mod.default).toBe(PricingPage);
    });

    it('should load PokemonsPage for "pokemon/page/:page"', async () => {
      const route = routes.find((r) => r.path === 'pokemon/page/:page')!;
      const mod = (await route.loadComponent!()) as any;
      expect(mod.default).toBe(PokemonsPage);
    });

    it('should load PokemonPageComponent for "pokemon/:id"', async () => {
      const route = routes.find((r) => r.path === 'pokemon/:id')!;
      const mod = (await route.loadComponent!()) as any;
      expect(mod.default).toBe(PokemonPageComponent);
    });

    it('should load ContactPage for "contact"', async () => {
      const route = routes.find((r) => r.path === 'contact')!;
      const mod = (await route.loadComponent!()) as any;
      expect(mod.default).toBe(ContactPage);
    });
  });

  describe('route resolvers', () => {
    it('should attach pokemonResolver to "pokemon/:id"', () => {
      const route = routes.find((r) => r.path === 'pokemon/:id')!;
      expect(route.resolve?.['pokemon']).toBe(pokemonResolver);
    });

    it('should not have resolvers on "about"', () => {
      const route = routes.find((r) => r.path === 'about')!;
      expect(route.resolve).toBeUndefined();
    });
  });

  describe('navigation', () => {
    it('should navigate to /about', async () => {
      await router.navigate(['/about']);
      expect(location.path()).toBe('/about');
    });

    it('should navigate to /pricing', async () => {
      await router.navigate(['/pricing']);
      expect(location.path()).toBe('/pricing');
    });

    it('should navigate to /pokemon/page/1', async () => {
      await router.navigate(['/pokemon/page/1']);
      expect(location.path()).toBe('/pokemon/page/1');
    });

    it('should navigate to /contact', async () => {
      await router.navigate(['/contact']);
      expect(location.path()).toBe('/contact');
    });

    it('should redirect unknown paths to /about', async () => {
      await router.navigate(['/someroute']);
      expect(location.path()).toBe('/about');
    });

    it('should redirect "/" to /about via wildcard', async () => {
      await router.navigate(['/']);
      expect(location.path()).toBe('/about');
    });
  });
});
