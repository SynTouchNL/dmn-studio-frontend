import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme-service/theme-service';

@Component({
    selector: 'app-theme-toggle-partial',
    imports: [],
    templateUrl: './theme-toggle-partial.html',
    styleUrl: './theme-toggle-partial.css',
})
export class ThemeTogglePartial {
    constructor(private themeService: ThemeService) {}

    isDark(): boolean {
        return this.themeService.isDark();
    }

    toggle(): void {
        this.themeService.toggle();
    }
}
