import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeTogglePartial } from './theme-toggle-partial';

describe('ThemeTogglePartial', () => {
    let component: ThemeTogglePartial;
    let fixture: ComponentFixture<ThemeTogglePartial>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ThemeTogglePartial],
        }).compileComponents();

        fixture = TestBed.createComponent(ThemeTogglePartial);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
