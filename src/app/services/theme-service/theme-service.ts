import { Injectable } from '@angular/core';

type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'dmnstudio-theme'; // Also used in index.html

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    private readonly root = document.documentElement;
    private theme: Theme = this.root.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';

    isDark(): boolean {
        return this.theme === 'dark';
    }

    toggle(): void {
        this.theme = this.isDark() ? 'light' : 'dark';
        this.root.setAttribute('data-bs-theme', this.theme);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, this.theme);
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    }
}
