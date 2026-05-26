import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
// import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';

// @Component({
//   selector: 'navbar',
//   template: ` <nav class="test-class"><a href="test-link">Test Link</a></nav> `,
// })
// class MockNavbar {}

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let app: App;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
    // await TestBed.configureTestingModule({
    //   imports: [App],
    // })
    //   .overrideComponent(App, {
    //     add: {
    //       imports: [MockNavbar],
    //     },
    //     remove: {
    //       imports: [Navbar],
    //     },
    //   })
    //   .compileComponents();

    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
  });

  it('should create the app', () => {
    expect(app).toBeTruthy();
  });

  describe('Renderization', () => {
    it('should render the navbar', () => {
      const compiled = fixture.nativeElement as HTMLElement;

      expect(compiled.querySelector('navbar')).toBeTruthy();
    });

    it('should render the router-outlet', () => {
      const compiled = fixture.nativeElement as HTMLElement;

      expect(compiled.querySelector('router-outlet')).toBeTruthy();
    });
  });
});
