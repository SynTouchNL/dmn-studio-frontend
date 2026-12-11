import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DomainFormPartial } from '../../../partials/domain-form-partial/domain-form-partial';

@Component({
    selector: 'app-domain-create-view',
    imports: [DomainFormPartial],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './domain-create-view.html'
})
export class DomainCreateView {
    constructor(titleService: Title) {
        titleService.setTitle('DMNStudio - Nieuw domein');
    }
}
