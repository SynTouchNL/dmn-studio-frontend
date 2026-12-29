import { TestBed } from '@angular/core/testing';

import { THEME_STORAGE_KEY, ThemeService } from './theme-service';

describe('ThemeService', () => {
    const root = document.documentElement;

    afterEach(() => {
        root.removeAttribute('data-bs-theme');
        localStorage.removeItem(THEME_STORAGE_KEY);
    });

    it('should start with the theme set on the page', () => {
        root.setAttribute('data-bs-theme', 'dark');

        expect(TestBed.inject(ThemeService).isDark()).toBeTrue();
    });

    it('should switch and remember the theme', () => {
        root.setAttribute('data-bs-theme', 'light');
        const service = TestBed.inject(ThemeService);

        service.toggle();

        expect(service.isDark()).toBeTrue();
        expect(root.getAttribute('data-bs-theme')).toBe('dark');
        expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    });
});
