import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-breadcrumbs-partial',
    imports: [
        RouterLink
    ],
  templateUrl: './breadcrumbs-partial.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './breadcrumbs-partial.css'
})

export class BreadcrumbsPartial {
  @Input() breadcrumbs: { label: string; url: string, current: boolean}[] = [];
}
